"use server";

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";

/**
 * Create a new medicine alarm
 */
export async function createAlarm(formData) {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("Unauthorized");
  }

  try {
    console.log("DB keys:", Object.keys(db));
    const user = await db.user.findUnique({
      where: { clerkUserId: userId },
    });

    if (!user) throw new Error("User not found");

    const medicineName = formData.get("medicineName");
    const dosage = formData.get("dosage");
    const time = formData.get("time");
    const days = formData.getAll("days");

    if (!medicineName || !time || days.length === 0) {
      throw new Error("Medicine name, time, and at least one day are required");
    }

    const alarm = await db.medicineAlarm.create({
      data: {
        userId: user.id,
        medicineName,
        dosage,
        time,
        days,
        isEnabled: true,
      },
    });

    revalidatePath("/medicine-alarms");
    return { success: true, alarm };
  } catch (error) {
    console.error("Failed to create alarm:", error);
    throw new Error("Failed to create alarm: " + error.message);
  }
}

/**
 * Get all alarms for the current user
 */
export async function getAlarms() {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("Unauthorized");
  }

  try {
    const user = await db.user.findUnique({
      where: { clerkUserId: userId },
    });

    if (!user) return { alarms: [] };

    const alarms = await db.medicineAlarm.findMany({
      where: { userId: user.id },
      orderBy: { time: "asc" },
    });

    return { alarms };
  } catch (error) {
    console.error("Failed to fetch alarms:", error);
    return { alarms: [] };
  }
}

/**
 * Delete an alarm
 */
export async function deleteAlarm(alarmId) {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("Unauthorized");
  }

  try {
    const user = await db.user.findUnique({
      where: { clerkUserId: userId },
    });

    if (!user) throw new Error("User not found");

    await db.medicineAlarm.delete({
      where: { 
        id: alarmId,
        userId: user.id // Ensure user owns the alarm
      },
    });

    revalidatePath("/medicine-alarms");
    return { success: true };
  } catch (error) {
    console.error("Failed to delete alarm:", error);
    throw new Error("Failed to delete alarm: " + error.message);
  }
}

/**
 * Toggle alarm enabled/disabled state
 */
export async function toggleAlarm(alarmId, isEnabled) {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("Unauthorized");
  }

  try {
    const user = await db.user.findUnique({
      where: { clerkUserId: userId },
    });

    if (!user) throw new Error("User not found");

    const updatedAlarm = await db.medicineAlarm.update({
      where: { 
        id: alarmId,
        userId: user.id 
      },
      data: { isEnabled },
    });

    revalidatePath("/medicine-alarms");
    return { success: true, alarm: updatedAlarm };
  } catch (error) {
    console.error("Failed to toggle alarm:", error);
    throw new Error("Failed to toggle alarm: " + error.message);
  }
}
