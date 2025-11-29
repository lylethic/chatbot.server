import z from 'zod';

/**
 * Create user context input schema
 */
export const CreateUserContextInputSchema = z
  .object({
    userId: z.string().length(36, 'User ID phải là UUID hợp lệ'),
    currentApp: z.string().max(255).optional(),
    currentLocation: z.string().max(100).optional(),
    workMode: z.enum(['normal', 'focus', 'dnd', 'away']).default('normal'),
    activeWindows: z.any().optional(), // JSON array
    recentFiles: z.any().optional(), // JSON array
    ongoingTasks: z.any().optional(), // JSON array
  })
  .strict();

export type CreateUserContextInputType = z.TypeOf<
  typeof CreateUserContextInputSchema
>;

/**
 * Update user context input schema
 */
export const UpdateUserContextInputSchema = z
  .object({
    currentApp: z.string().max(255).optional(),
    currentLocation: z.string().max(100).optional(),
    workMode: z.enum(['normal', 'focus', 'dnd', 'away']).optional(),
    activeWindows: z.any().optional(),
    recentFiles: z.any().optional(),
    ongoingTasks: z.any().optional(),
  })
  .strict();

export type UpdateUserContextInputType = z.TypeOf<
  typeof UpdateUserContextInputSchema
>;

/**
 * Query user contexts input schema
 */
export const QueryUserContextsInputSchema = z.object({
  userId: z.string().length(36).optional(),
  workMode: z.string().optional(),
  limit: z
    .string()
    .optional()
    .transform((val) => (val ? parseInt(val, 10) : 20)),
  isActive: z
    .string()
    .optional()
    .transform((val) => val === 'true'),
  after: z.string().optional(),
  before: z.string().optional(),
  cursor: z.string().optional(),
  isDeleted: z
    .string()
    .optional()
    .transform((val) => val === 'true'),
});

export type QueryUserContextsInputType = z.TypeOf<
  typeof QueryUserContextsInputSchema
>;
