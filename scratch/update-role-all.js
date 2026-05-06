const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const result = await prisma.user.updateMany({
    where: {
      OR: [
        { email: { contains: 'anurag', mode: 'insensitive' } },
        { name: { contains: 'anurag', mode: 'insensitive' } }
      ]
    },
    data: { 
      role: 'DOCTOR',
      specialty: 'General Physician',
      experience: 10,
      description: 'Experienced general physician providing online consultations.',
      verificationStatus: 'VERIFIED'
    }
  });
  
  console.log(`Updated ${result.count} users to DOCTOR role.`);
  
  const users = await prisma.user.findMany({
     where: { role: 'DOCTOR' },
     select: { email: true, role: true }
  });
  console.log('Current Doctors:', users);
}

main()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect());
