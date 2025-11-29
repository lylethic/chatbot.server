import prisma from '../config/prisma';
import { generateId } from '../utils/generateId';
import { buildFindManyArgs, buildIdKeysetPagination } from './filter';

export async function createUser(data: any) {
  const id = generateId();
  // If a role name was provided, resolve to roleId
  let roleId = data.roleId;
  const roleName = data.role;
  if (!roleId) {
    const _roleName = roleName || 'user';
    const role = await prisma.role.findUnique({
      where: { name: _roleName },
    });
    if (role) roleId = role.id;
  }
  return prisma.user.create({
    data: { id, ...(data || {}), roleId },
    include: { role: true },
  });
}

export async function findUsers(query: any) {
  const args = buildFindManyArgs(query, [
    'email',
    'username',
    'isDeleted',
    'isActive',
    'createdAt',
  ]);
  const whereBase = { isDeleted: false, ...(args.where || {}) } as any;
  const idPagination = buildIdKeysetPagination(query, 'id', 'asc');

  const where = { ...whereBase, ...(idPagination.where || {}) } as any;
  const collection = await prisma.user.findMany({
    where,
    take: idPagination.take || args.take,
    orderBy: idPagination.orderBy || (args.orderBy as any),
    include: { role: true },
  });
  return collection;
}

export async function getUserById(id: string) {
  return prisma.user.findUnique({
    where: { id },
    include: { role: true },
  });
}

export async function updateUserById(id: string, data: any) {
  return prisma.user.update({ where: { id }, data });
}

export async function softDeleteUserById(id: string) {
  return prisma.user.update({
    where: { id },
    data: { isDeleted: true, isActive: false },
  });
}
