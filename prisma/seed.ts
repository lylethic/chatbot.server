// @ts-nocheck
import { PrismaClient } from '@prisma/client';
import { v7 as uuid7 } from 'uuid';

const prisma = new PrismaClient();

async function main() {
  // simple seed user
  // create roles
  const userRole = await prisma.role.upsert({
    where: { name: 'user' },
    update: {},
    create: { id: uuid7(), name: 'user', description: 'Default user' },
  });
  const adminRole = await prisma.role.upsert({
    where: { name: 'admin' },
    update: {},
    create: { id: uuid7(), name: 'admin', description: 'Administrator' },
  });

  // create admin user with role
  await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      id: uuid7(),
      email: 'admin@example.com',
      username: 'admin',
      passwordHash: 'passwordhash',
      fullName: 'Admin User',
      roleId: adminRole.id,
    },
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
