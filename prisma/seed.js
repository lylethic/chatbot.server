'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
const client_1 = require('@prisma/client');
const uuid_1 = require('uuid');
const prisma = new client_1.PrismaClient();
async function main() {
  // create roles
  const userRole = await prisma.role.upsert({
    where: { name: 'user' },
    update: {},
    create: { id: (0, uuid_1.v7)(), name: 'user', description: 'Default user' },
  });
  const adminRole = await prisma.role.upsert({
    where: { name: 'admin' },
    update: {},
    create: {
      id: (0, uuid_1.v7)(),
      name: 'admin',
      description: 'Administrator',
    },
  });
  // create admin user with role
  await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      id: (0, uuid_1.v7)(),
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
//# sourceMappingURL=seed.js.map
