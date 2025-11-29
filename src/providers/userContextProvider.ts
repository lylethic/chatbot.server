import prisma from '../config/prisma';
import { generateId } from '../utils/generateId';
import { buildFindManyArgs, buildIdKeysetPagination } from './filter';

export async function createUserContext(data: any) {
  const id = generateId();
  return prisma.userContext.create({ data: { id, ...data } });
}

export async function findUserContexts(query: any) {
  const args = buildFindManyArgs(query, ['userId', 'isDeleted', 'isActive']);
  const whereBase = { isDeleted: false, ...(args.where || {}) } as any;
  const idPagination = buildIdKeysetPagination(query, 'id', 'asc');
  const where = { ...whereBase, ...(idPagination.where || {}) } as any;
  const collection = await prisma.userContext.findMany({
    where,
    take: idPagination.take || args.take,
    orderBy: idPagination.orderBy || (args.orderBy as any),
  });
  return collection;
}

export async function getUserContextById(id: string) {
  return prisma.userContext.findUnique({ where: { id } });
}

export async function updateUserContextById(id: string, data: any) {
  return prisma.userContext.update({ where: { id }, data });
}

export async function softDeleteUserContextById(id: string) {
  return prisma.userContext.update({
    where: { id },
    data: { isDeleted: true, isActive: false },
  });
}
