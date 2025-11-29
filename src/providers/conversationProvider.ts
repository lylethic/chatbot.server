import prisma from '../config/prisma';
import { generateId } from '../utils/generateId';
import { buildFindManyArgs, buildIdKeysetPagination } from './filter';

export async function createConversation(data: any) {
  const id = generateId();
  return prisma.conversation.create({ data: { id, ...data } });
}

export async function findConversations(query: any) {
  const args = buildFindManyArgs(query, [
    'userId',
    'sessionId',
    'isDeleted',
    'isActive',
    'createdAt',
    'intentName',
  ]);
  const whereBase = { isDeleted: false, ...(args.where || {}) } as any;
  const idPagination = buildIdKeysetPagination(query, 'id', 'asc');

  const where = { ...whereBase, ...(idPagination.where || {}) } as any;
  const collection = await prisma.conversation.findMany({
    where,
    take: idPagination.take || args.take,
    orderBy: idPagination.orderBy || (args.orderBy as any),
  });
  return collection;
}

export async function getConversationById(id: string) {
  return prisma.conversation.findUnique({ where: { id } });
}

export async function updateConversationById(id: string, data: any) {
  return prisma.conversation.update({ where: { id }, data });
}

export async function softDeleteConversationById(id: string) {
  return prisma.conversation.update({
    where: { id },
    data: { isDeleted: true, isActive: false },
  });
}
