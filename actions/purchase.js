"use server";

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";

export async function purchaseCredits(packageId, amount) {
  try {
    const { userId: clerkUserId } = await auth();
    if (!clerkUserId) {
      throw new Error("Unauthorized");
    }

    const user = await db.user.findUnique({
      where: { clerkUserId },
    });

    if (!user) {
      throw new Error("User not found");
    }

    // Update user credits and create transaction
    await db.$transaction(async (tx) => {
      // Create transaction record
      await tx.creditTransaction.create({
        data: {
          userId: user.id,
          amount: amount,
          type: "CREDIT_PURCHASE",
          packageId: packageId,
        },
      });

      // Update user's credit balance
      await tx.user.update({
        where: { id: user.id },
        data: {
          credits: {
            increment: amount,
          },
        },
      });
    });

    revalidatePath("/");
    revalidatePath("/pricing");
    revalidatePath("/doctors");
    
    return { success: true };
  } catch (error) {
    console.error("Purchase failed:", error);
    return { success: false, error: error.message };
  }
}
