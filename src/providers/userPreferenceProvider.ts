import prisma from '../config/prisma';
import { generateId } from '../utils/generateId';
import { buildFindManyArgs, buildIdKeysetPagination } from './filter';

export async function createUserPreference(data: any) {
  const id = generateId();
  return prisma.userPreference.create({ data: { id, ...data } });
}

export async function findUserPreferences(query: any) {
  const args = buildFindManyArgs(query, ['userId', 'isDeleted', 'isActive']);
  const whereBase = { isDeleted: false, ...(args.where || {}) } as any;
  const idPagination = buildIdKeysetPagination(query, 'id', 'asc');

  if (query.after || query.before || query.cursor) {
    const where = { ...whereBase, ...(idPagination.where || {}) } as any;
    const collection = await prisma.userPreference.findMany({
      where,
      take: idPagination.take,
      orderBy: idPagination.orderBy as any,
    });
    return collection;
  }

  const collection = await prisma.userPreference.findMany({
    where: whereBase,
    take: args.take,
    orderBy: args.orderBy as any,
  });
  return collection;
}

export async function getUserPreferenceById(id: string) {
  return prisma.userPreference.findUnique({ where: { id } });
}

export async function updateUserPreferenceById(id: string, data: any) {
  return prisma.userPreference.update({ where: { id }, data });
}

export async function softDeleteUserPreferenceById(id: string) {
  return prisma.userPreference.update({
    where: { id },
    data: { isDeleted: true, isActive: false },
  });
}
