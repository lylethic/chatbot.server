import z from 'zod';

/**
 * Create notification input schema
 */
export const CreateNotificationInputSchema = z
  .object({
    userId: z.string().length(36, 'User ID phải là UUID hợp lệ'),
    type: z.string().max(100, 'Type là bắt buộc').min(1),
    data: z.any().optional(), // JSON
  })
  .strict();

export type CreateNotificationInputType = z.TypeOf<
  typeof CreateNotificationInputSchema
>;

/**
 * Update notification input schema
 */
export const UpdateNotificationInputSchema = z
  .object({
    type: z.string().max(100).optional(),
    data: z.any().optional(),
    isRead: z.boolean().optional(),
  })
  .strict();

export type UpdateNotificationInputType = z.TypeOf<
  typeof UpdateNotificationInputSchema
>;

/**
 * Query notifications input schema
 */
export const QueryNotificationsInputSchema = z.object({
  userId: z.string().length(36).optional(),
  type: z.string().optional(),
  isRead: z
    .string()
    .optional()
    .transform((val) => val === 'true'),
  limit: z
    .string()
    .optional()
    .transform((val) => (val ? parseInt(val, 10) : 20)),
  orderBy: z.string().optional(),
  isDeleted: z
    .string()
    .optional()
    .transform((val) => val === 'true'),
  after: z.string().optional(),
  before: z.string().optional(),
  cursor: z.string().optional(),
});

export type QueryNotificationsInputType = z.TypeOf<
  typeof QueryNotificationsInputSchema
>;
