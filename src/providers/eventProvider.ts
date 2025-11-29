import prisma from '../config/prisma';
import { generateId } from '../utils/generateId';
import { buildFindManyArgs, buildIdKeysetPagination } from './filter';

export async function createEvent(data: any) {
  const id = generateId();
  return prisma.event.create({ data: { id, ...data } });
}

export async function findEvents(query: any) {
  const args = buildFindManyArgs(query, [
    'userId',
    'isDeleted',
    'isActive',
    'startTime',
    'createdAt',
    'status',
  ]);
  const whereBase = { isDeleted: false, ...(args.where || {}) } as any;
  const idPagination = buildIdKeysetPagination(query, 'id', 'asc');

  if (query.after || query.before || query.cursor) {
    const where = { ...whereBase, ...(idPagination.where || {}) } as any;
    const collection = await prisma.event.findMany({
      where,
      take: idPagination.take,
      orderBy: idPagination.orderBy as any,
    });
    return collection;
  }

  const collection = await prisma.event.findMany({
    where: whereBase,
    take: args.take,
    orderBy: args.orderBy as any,
  });
  return collection;
}

export async function getEventById(id: string) {
  return prisma.event.findUnique({ where: { id } });
}

export async function updateEventById(id: string, data: any) {
  return prisma.event.update({ where: { id }, data });
}

export async function softDeleteEventById(id: string) {
  return prisma.event.update({
    where: { id },
    data: { isDeleted: true, isActive: false },
  });
}
