const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const users = await prisma.user.findMany({
    orderBy: { updatedAt: 'desc' },
    take: 5
  });
  
  console.log('Recent Users:');
  users.forEach(u => {
    console.log(`ID: ${u.id}, Email: ${u.email}, Role: ${u.role}, Name: ${u.name}`);
  });

  if (users.length > 0) {
    const latestUser = users[0];
    console.log(`\nUpdating latest user (${latestUser.email}) to DOCTOR...`);
    
    await prisma.user.update({
      where: { id: latestUser.id },
      data: { 
        role: 'DOCTOR',
        specialty: 'General Physician',
        experience: 10,
        description: 'Experienced general physician providing online consultations.',
        verificationStatus: 'VERIFIED'
      }
    });
    
    console.log('Update Successful!');
  }
}

main()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect());
