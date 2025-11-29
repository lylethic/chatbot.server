import z from 'zod';

/**
 * Create event input schema
 */
export const CreateEventInputSchema = z
  .object({
    userId: z.string().length(36, 'User ID phải là UUID hợp lệ'),
    title: z.string().min(1, 'Tiêu đề là bắt buộc').max(500),
    description: z.string().optional(),
    startTime: z.string().datetime('Start time phải là ISO datetime'),
    endTime: z.string().datetime('End time phải là ISO datetime'),
    location: z.string().max(500).optional(),
    attendees: z.any().optional(), // JSON array
    reminderTime: z.any().optional(), // JSON
    status: z
      .enum(['upcoming', 'ongoing', 'completed', 'cancelled'])
      .default('upcoming'),
    isAllDay: z.boolean().default(false),
    recurrence: z.string().max(50).optional(), // daily, weekly, monthly, yearly
    eventCreatedBy: z.enum(['user', 'ai']).default('user'),
  })
  .strict();

export type CreateEventInputType = z.TypeOf<typeof CreateEventInputSchema>;

/**
 * Update event input schema
 */
export const UpdateEventInputSchema = z
  .object({
    title: z.string().max(500).optional(),
    description: z.string().optional(),
    startTime: z.string().datetime().optional(),
    endTime: z.string().datetime().optional(),
    location: z.string().max(500).optional(),
    attendees: z.any().optional(),
    reminderTime: z.any().optional(),
    status: z
      .enum(['upcoming', 'ongoing', 'completed', 'cancelled'])
      .optional(),
    isAllDay: z.boolean().optional(),
    recurrence: z.string().max(50).optional(),
  })
  .strict();

export type UpdateEventInputType = z.TypeOf<typeof UpdateEventInputSchema>;

/**
 * Query events input schema
 */
export const QueryEventsInputSchema = z.object({
  userId: z.string().length(36).optional(),
  status: z.string().optional(),
  startDate: z.string().optional(), // filter by date range
  endDate: z.string().optional(),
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

export type QueryEventsInputType = z.TypeOf<typeof QueryEventsInputSchema>;
