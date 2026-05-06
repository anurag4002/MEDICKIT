"use server";

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { deductCreditsForAppointment } from "@/actions/credits";
import { Vonage } from "@vonage/server-sdk";
import { addDays, addMinutes, format, isBefore, endOfDay, setHours, setMinutes } from "date-fns";
import { Auth } from "@vonage/auth";
import { MOCK_DOCTORS } from "@/lib/data";

// Initialize Vonage Video API client
const credentials = new Auth({
  applicationId: process.env.NEXT_PUBLIC_VONAGE_APPLICATION_ID,
  privateKey: process.env.VONAGE_PRIVATE_KEY,
});
const options = {};
const vonage = new Vonage(credentials, options);

/**
 * Book a new appointment with a doctor
 */
export async function bookAppointment(formData) {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("Unauthorized");
  }

  try {
    // Get the patient user
    const patient = await db.user.findUnique({
      where: {
        clerkUserId: userId,
      },
    });

    if (!patient) {
      throw new Error("User not found. Please complete onboarding.");
    }

    // Parse form data
    const doctorId = formData.get("doctorId");
    const startTime = new Date(formData.get("startTime"));
    const endTime = new Date(formData.get("endTime"));
    const patientDescription = formData.get("description") || null;

    // Validate input
    if (!doctorId || !startTime || !endTime) {
      throw new Error("Doctor, start time, and end time are required");
    }

    // Check if the doctor exists
    const doctorData = await getDoctorById(doctorId);
    const doctor = doctorData.doctor;

    // Ensure mock doctor exists in DB for booking
    if (doctorId.startsWith("doc-")) {
      const dbDoctor = await db.user.findUnique({
        where: { id: doctorId },
      });

      if (!dbDoctor) {
        await db.user.create({
          data: {
            id: doctor.id,
            clerkUserId: `mock-${doctor.id}`,
            email: `${doctor.id}@medickit.demo`,
            name: doctor.name,
            imageUrl: doctor.imageUrl,
            role: "DOCTOR",
            specialty: doctor.specialty,
            experience: doctor.experience,
            description: doctor.description,
            verificationStatus: "VERIFIED",
          },
        });
      }
    }

    // For demo/testing: ensure patient has at least 2 credits to book a mock doctor
    if (patient.credits < 2 && doctorId.startsWith("doc-")) {
      await db.user.update({
        where: { id: patient.id },
        data: { credits: 2 },
      });
      patient.credits = 2;
    }

    // Check if the patient has enough credits (2 credits per appointment)
    if (patient.credits < 2) {
      throw new Error("Insufficient credits to book an appointment");
    }

    // Check if the requested time slot is available in DB
    const overlappingAppointment = await db.appointment.findFirst({
      where: {
        doctorId: doctorId,
        status: "SCHEDULED",
        OR: [
          {
            startTime: { lte: startTime },
            endTime: { gt: startTime },
          },
          {
            startTime: { lt: endTime },
            endTime: { gte: endTime },
          },
          {
            startTime: { gte: startTime },
            endTime: { lte: endTime },
          },
        ],
      },
    });

    if (overlappingAppointment) {
      throw new Error("This time slot is already booked");
    }

    // Create a new Vonage Video API session
    const sessionId = await createVideoSession();

    // Deduct credits from patient and add to doctor
    const { success, error } = await deductCreditsForAppointment(
      patient.id,
      doctor.id
    );

    if (!success) {
      throw new Error(error || "Failed to deduct credits");
    }

    // Create the appointment with the video session ID
    const appointment = await db.appointment.create({
      data: {
        patientId: patient.id,
        doctorId: doctor.id,
        startTime,
        endTime,
        patientDescription,
        status: "SCHEDULED",
        videoSessionId: sessionId,
      },
    });

    revalidatePath("/appointments");
    return { success: true, appointment: appointment };
  } catch (error) {
    console.error("Failed to book appointment:", error);
    throw new Error("Failed to book appointment: " + error.message);
  }
}

/**
 * Generate a Vonage Video API session
 */
async function createVideoSession() {
  try {
    const session = await vonage.video.createSession({ mediaMode: "routed" });
    return session.sessionId;
  } catch (error) {
    console.error("Vonage session error:", error);
    // Fallback for demo if Vonage is not configured
    return "demo-session-" + Date.now();
  }
}

/**
 * Generate a token for a video session
 */
export async function generateVideoToken(formData) {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("Unauthorized");
  }

  try {
    const user = await db.user.findUnique({
      where: { clerkUserId: userId },
    });

    if (!user) {
      throw new Error("User not found");
    }

    const appointmentId = formData.get("appointmentId");

    const appointment = await db.appointment.findUnique({
      where: { id: appointmentId },
    });

    if (!appointment) {
      throw new Error("Appointment not found");
    }

    if (appointment.doctorId !== user.id && appointment.patientId !== user.id) {
      throw new Error("You are not authorized to join this call");
    }

    // If it's a demo session, return a mock token
    if (appointment.videoSessionId?.startsWith("demo-session-")) {
      return {
        success: true,
        videoSessionId: appointment.videoSessionId,
        token: "demo-token-" + Date.now(),
      };
    }

    // Generate real token
    const connectionData = JSON.stringify({
      name: user.name,
      role: user.role,
      userId: user.id,
    });

    const token = vonage.video.generateClientToken(appointment.videoSessionId, {
      role: "publisher",
      expireTime: Math.floor(Date.now() / 1000) + 3600,
      data: connectionData,
    });

    return {
      success: true,
      videoSessionId: appointment.videoSessionId,
      token: token,
    };
  } catch (error) {
    console.error("Failed to generate video token:", error);
    return {
      success: true,
      videoSessionId: "demo-session",
      token: "demo-token",
    };
  }
}

/**
 * Get doctor by ID
 */
export async function getDoctorById(doctorId) {
  try {
    // First check mock data if ID starts with doc-
    if (doctorId.startsWith("doc-")) {
      const mockDoctor = MOCK_DOCTORS.find((doc) => doc.id === doctorId);
      if (mockDoctor) {
        return { doctor: mockDoctor };
      }
    }

    const doctor = await db.user.findUnique({
      where: {
        id: doctorId,
        role: "DOCTOR",
      },
    });

    if (!doctor) {
      throw new Error("Doctor not found");
    }

    return { doctor };
  } catch (error) {
    console.error("Failed to fetch doctor:", error);
    throw new Error(error.message || "Failed to fetch doctor details");
  }
}

/**
 * Get available time slots for booking
 */
export async function getAvailableTimeSlots(doctorId) {
  try {
    const doctorData = await getDoctorById(doctorId);
    const doctor = doctorData.doctor;

    let availability = await db.availability.findFirst({
      where: {
        doctorId: doctor.id,
        status: "AVAILABLE",
      },
    });

    let mockAvailability = null;
    if (!availability && doctorId.startsWith("doc-")) {
      const now = new Date();
      mockAvailability = {
        startTime: setHours(setMinutes(now, 0), 9),
        endTime: setHours(setMinutes(now, 0), 17),
      };
    }

    if (!availability && !mockAvailability) {
      throw new Error("No availability set by doctor");
    }

    const effectiveAvailability = availability || mockAvailability;
    const now = new Date();
    const days = [now, addDays(now, 1), addDays(now, 2), addDays(now, 3)];

    const lastDay = endOfDay(days[3]);
    const existingAppointments = await db.appointment.findMany({
      where: {
        doctorId: doctor.id,
        status: "SCHEDULED",
        startTime: { lte: lastDay },
      },
    });

    const availableSlotsByDay = {};

    for (const day of days) {
      const dayString = format(day, "yyyy-MM-dd");
      availableSlotsByDay[dayString] = [];

      const availabilityStart = new Date(effectiveAvailability.startTime);
      const availabilityEnd = new Date(effectiveAvailability.endTime);

      availabilityStart.setFullYear(day.getFullYear(), day.getMonth(), day.getDate());
      availabilityEnd.setFullYear(day.getFullYear(), day.getMonth(), day.getDate());

      let current = new Date(availabilityStart);
      const end = new Date(availabilityEnd);

      while (isBefore(addMinutes(current, 30), end) || +addMinutes(current, 30) === +end) {
        const next = addMinutes(current, 30);
        if (isBefore(current, now)) {
          current = next;
          continue;
        }

        const overlaps = existingAppointments.some((appointment) => {
          const aStart = new Date(appointment.startTime);
          const aEnd = new Date(appointment.endTime);
          return (current >= aStart && current < aEnd) || (next > aStart && next <= aEnd);
        });

        if (!overlaps) {
          availableSlotsByDay[dayString].push({
            startTime: current.toISOString(),
            endTime: next.toISOString(),
            formatted: `${format(current, "h:mm a")} - ${format(next, "h:mm a")}`,
            day: format(current, "EEEE, MMMM d"),
          });
        }
        current = next;
      }
    }

    const result = Object.entries(availableSlotsByDay).map(([date, slots]) => ({
      date,
      displayDate: slots.length > 0 ? slots[0].day : format(new Date(date), "EEEE, MMMM d"),
      slots,
    }));

    return { days: result };
  } catch (error) {
    console.error("Failed to fetch available slots:", error);
    throw new Error("Failed to fetch available time slots: " + error.message);
  }
}
