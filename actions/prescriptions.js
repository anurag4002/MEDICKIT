"use server";

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";

export async function uploadPrescription(appointmentId, imageUrl) {
  try {
    const { userId: clerkUserId } = await auth();
    if (!clerkUserId) throw new Error("Unauthorized");

    const user = await db.user.findUnique({
      where: { clerkUserId },
    });

    if (!user) throw new Error("User not found");

    const appointment = await db.appointment.findUnique({
      where: { id: appointmentId },
      include: { doctor: true, patient: true },
    });

    if (!appointment) throw new Error("Appointment not found");

    // Create prescription record
    const prescription = await db.prescription.create({
      data: {
        appointmentId,
        patientId: appointment.patientId,
        doctorId: appointment.doctorId,
        imageUrl,
        status: "PROCESSING",
      },
    });

    // Simulate AI Processing (Wait 3 seconds)
    // In a real app, this would be a background job
    
    revalidatePath(`/appointments/${appointmentId}`);
    return { success: true, prescriptionId: prescription.id };
  } catch (error) {
    console.error("Upload failed:", error);
    return { success: false, error: error.message };
  }
}

export async function getPrescription(id) {
  try {
    const prescription = await db.prescription.findFirst({
      where: { 
        OR: [
          { id },
          { appointmentId: id }
        ]
      },
      include: {
        appointment: {
          include: {
            doctor: true,
            patient: true,
          },
        },
      },
    });
    return { success: true, prescription };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

export async function updatePrescriptionContent(id, medicines, extractedText) {
  try {
    const prescription = await db.prescription.update({
      where: { id },
      data: {
        medicines,
        extractedText,
        status: "COMPLETED",
      },
    });
    return { success: true, prescription };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

export async function savePrescription(appointmentId, medicines) {
  try {
    const { userId: clerkUserId } = await auth();
    if (!clerkUserId) throw new Error("Unauthorized");

    const user = await db.user.findUnique({
      where: { clerkUserId },
    });

    if (!user || user.role !== "DOCTOR") throw new Error("Only doctors can prescribe");

    const appointment = await db.appointment.findUnique({
      where: { id: appointmentId },
    });

    if (!appointment) throw new Error("Appointment not found");

    // Upsert prescription record
    const prescription = await db.prescription.upsert({
      where: { appointmentId },
      update: {
        medicines,
        status: "COMPLETED",
      },
      create: {
        appointmentId,
        patientId: appointment.patientId,
        doctorId: appointment.doctorId,
        medicines,
        status: "COMPLETED",
      },
    });

    revalidatePath(`/appointments/${appointmentId}`);
    revalidatePath(`/prescriptions/${appointmentId}`);
    return { success: true, prescription };
  } catch (error) {
    console.error("Save prescription failed:", error);
    return { success: false, error: error.message };
  }
}
