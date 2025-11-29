import prisma from '../config/prisma';
import { generateId } from '../utils/generateId';
import { buildFindManyArgs, buildIdKeysetPagination } from './filter';

export async function createAnalytics(data: any) {
  const id = generateId();
  return prisma.analytics.create({ data: { id, ...data } });
}

export async function findAnalytics(query: any) {
  const args = buildFindManyArgs(query, [
    'userId',
    'date',
    'isDeleted',
    'isActive',
  ]);
  const whereBase = { isDeleted: false, ...(args.where || {}) } as any;
  const idPagination = buildIdKeysetPagination(query, 'id', 'asc');

  if (query.after || query.before || query.cursor) {
    const where = { ...whereBase, ...(idPagination.where || {}) } as any;
    const collection = await prisma.analytics.findMany({
      where,
      take: idPagination.take,
      orderBy: idPagination.orderBy as any,
    });
    return collection;
  }

  const collection = await prisma.analytics.findMany({
    where: whereBase,
    take: args.take,
    orderBy: args.orderBy as any,
  });
  return collection;
}

export async function getAnalyticsById(id: string) {
  return prisma.analytics.findUnique({ where: { id } });
}

export async function updateAnalyticsById(id: string, data: any) {
  return prisma.analytics.update({ where: { id }, data });
}

export async function softDeleteAnalyticsById(id: string) {
  return prisma.analytics.update({
    where: { id },
    data: { isDeleted: true, isActive: false },
  });
}
