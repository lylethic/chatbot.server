import prisma from '../config/prisma';
import { generateId } from '../utils/generateId';
import { buildFindManyArgs, buildIdKeysetPagination } from './filter';

export async function createSystemLog(data: any) {
  const id = generateId();
  return prisma.systemLog.create({ data: { id, ...data } });
}

export async function findSystemLogs(query: any) {
  const args = buildFindManyArgs(query, [
    'level',
    'userId',
    'isDeleted',
    'isActive',
  ]);
  const whereBase = { isDeleted: false, ...(args.where || {}) } as any;
  const idPagination = buildIdKeysetPagination(query, 'id', 'asc');
  const where = { ...whereBase, ...(idPagination.where || {}) } as any;
  const collection = await prisma.systemLog.findMany({
    where,
    take: idPagination.take || args.take,
    orderBy: idPagination.orderBy || (args.orderBy as any),
  });
  return collection;
}

export async function getSystemLogById(id: string) {
  return prisma.systemLog.findUnique({ where: { id } });
}

export async function updateSystemLogById(id: string, data: any) {
  return prisma.systemLog.update({ where: { id }, data });
}

export async function softDeleteSystemLogById(id: string) {
  return prisma.systemLog.update({
    where: { id },
    data: { isDeleted: true, isActive: false },
  });
}
