import prisma from '../config/prisma';
import { generateId } from '../utils/generateId';
import { buildFindManyArgs, buildIdKeysetPagination } from './filter';
import { getIoOrUndefined } from '../realtime';
import { notifyUser } from './notificationProvider';

export async function createReminder(data: any) {
  const id = generateId();
  const r = await prisma.reminder.create({ data: { id, ...data } });
  try {
    const io = getIoOrUndefined();
    if (io && data.userId) {
      io.to(`user:${data.userId}`).emit('reminder:created', r);
    }
    // Also send a notification event
    if (data.userId) {
      notifyUser(data.userId, 'reminder.created', r);
    }
  } catch (err: any) {
    console.warn('Realtime emit failed', err?.message ?? String(err));
  }
  // job scheduling unnecessary; poller will detect due reminders
  return r;
}

export async function findReminders(query: any) {
  const args = buildFindManyArgs(query, [
    'userId',
    'isDeleted',
    'isActive',
    'createdAt',
    'reminderTime',
    'priority',
  ]);
  const whereBase = { isDeleted: false, ...(args.where || {}) } as any;
  const idPagination = buildIdKeysetPagination(query, 'id', 'asc');

  if (query.after || query.before || query.cursor) {
    const where = { ...whereBase, ...(idPagination.where || {}) } as any;
    const collection = await prisma.reminder.findMany({
      where,
      take: idPagination.take,
      orderBy: idPagination.orderBy as any,
    });
    return collection;
  }

  const collection = await prisma.reminder.findMany({
    where: whereBase,
    take: args.take,
    orderBy: args.orderBy as any,
  });

  return collection;
}

export async function getReminderById(id: string) {
  return prisma.reminder.findUnique({ where: { id } });
}

export async function updateReminderById(id: string, data: any) {
  const updated = await prisma.reminder.update({ where: { id }, data });
  try {
    const io = getIoOrUndefined();
    if (io && updated.userId) {
      io.to(`user:${updated.userId}`).emit('reminder:updated', updated);
    }
    if (updated.userId) notifyUser(updated.userId, 'reminder.updated', updated);
  } catch (err: any) {
    console.warn('Realtime emit failed', err?.message ?? String(err));
  }
  // reschedule job
  // No scheduler - poller will pick up changes when polling
  return updated;
}

export async function softDeleteReminderById(id: string) {
  const deleted = await prisma.reminder.update({
    where: { id },
    data: { isDeleted: true, isActive: false },
  });
  try {
    const io = getIoOrUndefined();
    if (io && deleted.userId) {
      io.to(`user:${deleted.userId}`).emit('reminder:deleted', deleted);
    }
    if (deleted.userId) notifyUser(deleted.userId, 'reminder.deleted', deleted);
  } catch (err: any) {
    console.warn('Realtime emit failed', err?.message ?? String(err));
  }
  // remove scheduled job
  // Poller will not pick up deleted reminders; nothing else required
  return deleted;
}
