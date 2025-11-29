import prisma from '../config/prisma';
import { createNotification } from '../providers/notificationProvider';
import { emitToUser } from '../realtime';

let poller: NodeJS.Timeout | null = null;
let lastPollAt = 0;

export async function initReminderPoller(pollIntervalMs = 1000) {
  if (poller) return;
  // poller starts running
  poller = setInterval(async () => {
    try {
      const now = new Date();
      // Query for reminders that are due and not fired yet
      const reminders = await prisma.reminder.findMany({
        where: {
          // cast to any to allow `firedAt` field before Prisma client regens types
          isDeleted: false,
          isActive: true,
          reminderTime: { lte: now },
        } as any,
      } as any);

      for (const r of reminders) {
        try {
          // Attempt to claim the reminder by setting firedAt atomically (avoid duplicates across instances)
          const claimed = await prisma.reminder.updateMany({
            where: { id: r.id, firedAt: null } as any,
            data: { firedAt: new Date() } as any,
          } as any);
          if ((claimed as any).count === 0) {
            // another instance claimed it
            continue;
          }

          // Create a persisted notification and emit
          const notification = await createNotification(
            r.userId,
            'reminder.fired',
            {
              reminderId: r.id,
              title: r.title,
              description: r.description,
            }
          );
          emitToUser(r.userId, 'reminder:fired', notification);
          // job successfully processed
        } catch (err: any) {
          console.warn(
            'Failed to process reminder',
            r.id,
            err?.message ?? String(err)
          );
          // in case processing failed, try to rollback firedAt to allow future attempts
          try {
            await prisma.reminder.updateMany({
              where: { id: r.id } as any,
              data: { firedAt: null } as any,
            } as any);
          } catch (err2: any) {
            console.warn(
              'Failed to rollback firedAt',
              r.id,
              err2?.message ?? String(err2)
            );
          }
        }
      }
      lastPollAt = Date.now();
    } catch (err: any) {
      console.warn('Reminder poll error', err?.message ?? String(err));
    }
  }, pollIntervalMs);
  console.log('Reminder poller started');
}

export async function stopReminderPoller() {
  if (!poller) return;
  clearInterval(poller);
  poller = null;
}

export function getLastPoll() {
  return lastPollAt;
}
