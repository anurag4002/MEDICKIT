const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const doctors = await prisma.user.findMany({
    where: { role: 'DOCTOR' }
  });
  
  console.log(`Found ${doctors.length} doctors.`);

  let patient = await prisma.user.findFirst({
    where: { role: 'PATIENT' }
  });
  
  if (!patient) {
     patient = await prisma.user.create({
       data: {
         clerkUserId: 'test_patient_clerk_id_final',
         email: 'final_patient@example.com',
         name: 'Test Patient',
         role: 'PATIENT'
       }
     });
  }

  const now = new Date();
  const startTime = new Date(now.getTime() + 15 * 60 * 1000); 
  const endTime = new Date(startTime.getTime() + 45 * 60 * 1000); 

  for (const doctor of doctors) {
    await prisma.appointment.create({
      data: {
        patientId: patient.id,
        doctorId: doctor.id,
        startTime: startTime,
        endTime: endTime,
        status: 'SCHEDULED',
        patientDescription: 'Mock appointment for testing dashboard view.',
        notes: 'Check pulse and blood pressure.'
      }
    });
    console.log(`Appointment created for doctor: ${doctor.email}`);
  }
  
  console.log('All doctors synced with a test appointment.');
}

main()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect());
