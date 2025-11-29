import prisma from '../config/prisma';
import { generateId } from '../utils/generateId';
import { buildFindManyArgs, buildIdKeysetPagination } from './filter';

export async function createAutomationExecution(data: any) {
  const id = generateId();
  return prisma.automationExecution.create({ data: { id, ...data } });
}

export async function findAutomationExecutions(query: any) {
  const args = buildFindManyArgs(query, [
    'automationId',
    'executedAt',
    'isDeleted',
    'isActive',
  ]);
  const whereBase = { isDeleted: false, ...(args.where || {}) } as any;
  const idPagination = buildIdKeysetPagination(query, 'id', 'asc');

  if (query.after || query.before || query.cursor) {
    const where = { ...whereBase, ...(idPagination.where || {}) } as any;
    const collection = await prisma.automationExecution.findMany({
      where,
      take: idPagination.take,
      orderBy: idPagination.orderBy as any,
    });
    return collection;
  }

  const collection = await prisma.automationExecution.findMany({
    where: whereBase,
    take: args.take,
    orderBy: args.orderBy as any,
  });
  return collection;
}

export async function getAutomationExecutionById(id: string) {
  return prisma.automationExecution.findUnique({ where: { id } });
}

export async function updateAutomationExecutionById(id: string, data: any) {
  return prisma.automationExecution.update({ where: { id }, data });
}

export async function softDeleteAutomationExecutionById(id: string) {
  return prisma.automationExecution.update({
    where: { id },
    data: { isDeleted: true, isActive: false },
  });
}
