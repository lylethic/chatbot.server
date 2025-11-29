import prisma from '../config/prisma';
import { generateId } from '../utils/generateId';
import { buildFindManyArgs, buildIdKeysetPagination } from './filter';

export async function createAutomation(data: any) {
  const id = generateId();
  return prisma.automation.create({ data: { id, ...data } });
}

export async function findAutomations(query: any) {
  const args = buildFindManyArgs(query, [
    'userId',
    'isEnabled',
    'isDeleted',
    'isActive',
    'createdAt',
  ]);
  const whereBase = { isDeleted: false, ...(args.where || {}) } as any;
  const idPagination = buildIdKeysetPagination(query, 'id', 'asc');

  if (query.after || query.before || query.cursor) {
    const where = { ...whereBase, ...(idPagination.where || {}) } as any;
    const collection = await prisma.automation.findMany({
      where,
      take: idPagination.take,
      orderBy: idPagination.orderBy as any,
    });
    return collection;
  }

  const collection = await prisma.automation.findMany({
    where: whereBase,
    take: args.take,
    orderBy: args.orderBy as any,
  });
  return collection;
}

export async function getAutomationById(id: string) {
  return prisma.automation.findUnique({ where: { id } });
}

export async function updateAutomationById(id: string, data: any) {
  return prisma.automation.update({ where: { id }, data });
}

export async function softDeleteAutomationById(id: string) {
  return prisma.automation.update({
    where: { id },
    data: { isDeleted: true, isActive: false },
  });
}
