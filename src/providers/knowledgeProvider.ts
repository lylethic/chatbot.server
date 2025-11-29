import prisma from '../config/prisma';
import { generateId } from '../utils/generateId';
import { buildFindManyArgs, buildIdKeysetPagination } from './filter';

export async function createKnowledge(data: any) {
  const id = generateId();
  return prisma.knowledgeBase.create({ data: { id, ...data } });
}

export async function findKnowledge(query: any) {
  const args = buildFindManyArgs(query, [
    'userId',
    'type',
    'isDeleted',
    'isActive',
  ]);
  const whereBase = { isDeleted: false, ...(args.where || {}) } as any;
  const idPagination = buildIdKeysetPagination(query, 'id', 'asc');
  const where = { ...whereBase, ...(idPagination.where || {}) } as any;
  const collection = await prisma.knowledgeBase.findMany({
    where,
    take: idPagination.take || args.take,
    orderBy: idPagination.orderBy || (args.orderBy as any),
  });
  return collection;
}

export async function getKnowledgeById(id: string) {
  return prisma.knowledgeBase.findUnique({ where: { id } });
}

export async function updateKnowledgeById(id: string, data: any) {
  return prisma.knowledgeBase.update({ where: { id }, data });
}

export async function softDeleteKnowledgeById(id: string) {
  return prisma.knowledgeBase.update({
    where: { id },
    data: { isDeleted: true, isActive: false },
  });
}
