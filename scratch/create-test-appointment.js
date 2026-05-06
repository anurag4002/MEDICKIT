const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  // Find the doctor (Anurag)
  const doctor = await prisma.user.findFirst({
    where: { email: 'mishraanurag66031@gmail.com' } // Using one of the updated emails
  });
  
  if (!doctor) {
    console.log('Doctor not found');
    return;
  }

  // Find or create a patient
  let patient = await prisma.user.findFirst({
    where: { role: 'PATIENT' }
  });
  
  if (!patient) {
     patient = await prisma.user.create({
       data: {
         clerkUserId: 'test_patient_clerk_id',
         email: 'patient@example.com',
         name: 'Test Patient',
         role: 'PATIENT'
       }
     });
  }

  const now = new Date();
  const startTime = new Date(now.getTime() + 10 * 60 * 1000); // 10 mins from now
  const endTime = new Date(startTime.getTime() + 30 * 60 * 1000); // 30 min duration

  // Create appointment
  const appointment = await prisma.appointment.create({
    data: {
      patientId: patient.id,
      doctorId: doctor.id,
      startTime: startTime,
      endTime: endTime,
      status: 'SCHEDULED',
      patientDescription: 'I have been having persistent headaches for the last 3 days.',
      notes: 'Initial checkup required.'
    }
  });

  console.log('Test Appointment Created:', appointment.id);
}

main()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect());
