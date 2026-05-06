const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  // Find all doctors with 'anurag'
  const doctors = await prisma.user.findMany({
    where: { 
      role: 'DOCTOR',
      OR: [
        { email: { contains: 'anurag', mode: 'insensitive' } },
        { name: { contains: 'anurag', mode: 'insensitive' } }
      ]
    }
  });
  
  console.log(`Found ${doctors.length} doctors.`);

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
  const startTime = new Date(now.getTime() + 10 * 60 * 1000); 
  const endTime = new Date(startTime.getTime() + 30 * 60 * 1000); 

  for (const doctor of doctors) {
    // Check if appointment already exists to avoid duplicates
    const existing = await prisma.appointment.findFirst({
      where: { doctorId: doctor.id, patientId: patient.id }
    });
    
    if (!existing) {
      await prisma.appointment.create({
        data: {
          patientId: patient.id,
          doctorId: doctor.id,
          startTime: startTime,
          endTime: endTime,
          status: 'SCHEDULED',
          patientDescription: 'Persistent headaches and slight fever.',
          notes: 'Standard checkup.'
        }
      });
      console.log(`Created appointment for: ${doctor.email}`);
    } else {
      console.log(`Appointment already exists for: ${doctor.email}`);
    }
  }
}

main()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect());
