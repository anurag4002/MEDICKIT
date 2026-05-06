import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { notFound, redirect } from "next/navigation";
import { ReceiptView } from "@/components/receipt-view";

export default async function ReceiptPage({ params }) {
  const { appointmentId } = params;
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  const user = await db.user.findUnique({
    where: { clerkUserId: userId },
  });

  const appointment = await db.appointment.findUnique({
    where: { id: appointmentId },
    include: {
      doctor: {
        select: {
          name: true,
          specialty: true,
        },
      },
      patient: {
        select: {
          name: true,
          email: true,
        },
      },
    },
  });

  if (!appointment) {
    notFound();
  }

  // Verify the user is either the patient, the doctor, or an admin
  if (
    appointment.patientId !== user?.id && 
    appointment.doctorId !== user?.id && 
    user?.role !== "ADMIN"
  ) {
    redirect("/onboarding");
  }

  return <ReceiptView appointment={appointment} />;
}
