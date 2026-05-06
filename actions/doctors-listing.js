"use server";

import { db } from "@/lib/prisma";
import { MOCK_DOCTORS } from "@/lib/data";

/**
 * Get doctors by specialty
 */
export async function getDoctorsBySpecialty(specialty) {
  try {
    const formattedSpecialty = specialty.split("%20").join(" ");
    
    // First try to get from database
    let doctors = await db.user.findMany({
      where: {
        role: "DOCTOR",
        verificationStatus: "VERIFIED",
        specialty: formattedSpecialty,
      },
      orderBy: {
        name: "asc",
      },
    });

    // If no doctors in DB, return mock data for demonstration
    if (doctors.length === 0) {
      doctors = MOCK_DOCTORS.filter(doc => doc.specialty === formattedSpecialty);
    }

    return { doctors };
  } catch (error) {
    console.error("Failed to fetch doctors by specialty:", error);
    return { error: "Failed to fetch doctors" };
  }
}
