import prisma from '../config/prisma';
import { generateId } from '../utils/generateId';
import { emitToUser } from '../realtime';
import { buildFindManyArgs, buildIdKeysetPagination } from './filter';

export async function createNotification(
  userId: string,
  type: string,
  data: any
) {
  const id = generateId();
  const rec = await prisma.notification.create({
    data: { id, userId, type, data },
  });
  try {
    emitToUser(userId, `notification:${type}`, rec);
  } catch (err: any) {
    console.warn('notifyUser failed', err?.message ?? String(err));
  }
  return rec;
}

export async function notifyUser(userId: string, type: string, data: any) {
  // wrapper for createNotification
  return createNotification(userId, type, data);
}

export async function findNotifications(userId: string, query: any) {
  const args = buildFindManyArgs(query, []);
  const whereBase: any = { userId, isDeleted: false, ...(args.where || {}) };
  const idPagination = buildIdKeysetPagination(query, 'id', 'desc');
  const where = whereBase;
  if (query.isRead !== undefined)
    where.isRead = query.isRead === 'true' || query.isRead === true;

  // Use keyset or default take. When no cursor supplied, idPagination.where will be empty so this returns a page with `take` items.
  const keysetWhere = { ...where, ...(idPagination.where || {}) } as any;
  const collection = await prisma.notification.findMany({
    where: keysetWhere,
    take: idPagination.take || args.take,
    orderBy: idPagination.orderBy as any,
  });
  return collection;
}

export async function markAsRead(notificationId: string) {
  return prisma.notification.update({
    where: { id: notificationId },
    data: { isRead: true },
  });
}
