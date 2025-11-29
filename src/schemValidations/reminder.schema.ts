import z from 'zod';

/**
 * Create reminder input schema
 */
export const CreateReminderInputSchema = z
  .object({
    userId: z.string().length(36, 'User ID phải là UUID hợp lệ'),
    title: z.string().min(1, 'Tiêu đề là bắt buộc').max(500),
    description: z.string().optional(),
    reminderTime: z.string().datetime('Reminder time phải là ISO datetime'),
    priority: z.enum(['low', 'medium', 'high']).default('medium'),
    recurrence: z.string().max(50).optional(), // daily, weekly, monthly
    tags: z.any().optional(), // JSON array
  })
  .strict();

export type CreateReminderInputType = z.TypeOf<
  typeof CreateReminderInputSchema
>;

/**
 * Update reminder input schema
 */
export const UpdateReminderInputSchema = z
  .object({
    title: z.string().max(500).optional(),
    description: z.string().optional(),
    reminderTime: z.string().datetime().optional(),
    priority: z.enum(['low', 'medium', 'high']).optional(),
    isCompleted: z.boolean().optional(),
    recurrence: z.string().max(50).optional(),
    tags: z.any().optional(),
  })
  .strict();

export type UpdateReminderInputType = z.TypeOf<
  typeof UpdateReminderInputSchema
>;

/**
 * Query reminders input schema
 */
export const QueryRemindersInputSchema = z.object({
  userId: z.string().length(36).optional(),
  isCompleted: z
    .string()
    .optional()
    .transform((val) => val === 'true'),
  priority: z.string().optional(),
  limit: z
    .string()
    .optional()
    .transform((val) => (val ? parseInt(val, 10) : 20)),
  orderBy: z.string().optional(),
  isActive: z
    .string()
    .optional()
    .transform((val) => val === 'true'),
  isDeleted: z
    .string()
    .optional()
    .transform((val) => val === 'true'),
  after: z.string().optional(),
  before: z.string().optional(),
  cursor: z.string().optional(),
});

export type QueryRemindersInputType = z.TypeOf<
  typeof QueryRemindersInputSchema
>;
