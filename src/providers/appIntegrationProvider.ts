import prisma from '../config/prisma';
import { generateId } from '../utils/generateId';
import { buildFindManyArgs, buildIdKeysetPagination } from './filter';

export async function createAppIntegration(data: any) {
  const id = generateId();
  return prisma.appIntegration.create({ data: { id, ...data } });
}

export async function findAppIntegrations(query: any) {
  const args = buildFindManyArgs(query, [
    'userId',
    'appName',
    'isActive',
    'isDeleted',
  ]);
  const whereBase = { isDeleted: false, ...(args.where || {}) } as any;
  const idPagination = buildIdKeysetPagination(query, 'id', 'asc');

  if (query.after || query.before || query.cursor) {
    const where = { ...whereBase, ...(idPagination.where || {}) } as any;
    const collection = await prisma.appIntegration.findMany({
      where,
      take: idPagination.take,
      orderBy: idPagination.orderBy as any,
    });
    return collection;
  }

  const collection = await prisma.appIntegration.findMany({
    where: whereBase,
    take: args.take,
    orderBy: args.orderBy as any,
  });
  return collection;
}

export async function getAppIntegrationById(id: string) {
  return prisma.appIntegration.findUnique({ where: { id } });
}

export async function updateAppIntegrationById(id: string, data: any) {
  return prisma.appIntegration.update({ where: { id }, data });
}

export async function softDeleteAppIntegrationById(id: string) {
  return prisma.appIntegration.update({
    where: { id },
    data: { isDeleted: true, isActive: false },
  });
}
