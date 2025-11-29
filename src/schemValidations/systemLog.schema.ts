import z from 'zod';

/**
 * Create system log input schema
 */
export const CreateSystemLogInputSchema = z
  .object({
    level: z.enum(['info', 'warn', 'error', 'debug']).default('info'),
    message: z.string().min(1, 'Message là bắt buộc'),
    module: z.string().max(100).optional(),
    stackTrace: z.string().optional(),
    metadata: z.any().optional(), // JSON
    userId: z.string().length(36).optional(),
  })
  .strict();

export type CreateSystemLogInputType = z.TypeOf<
  typeof CreateSystemLogInputSchema
>;

/**
 * Query system logs input schema
 */
export const QuerySystemLogsInputSchema = z.object({
  level: z.string().optional(),
  module: z.string().optional(),
  userId: z.string().length(36).optional(),
  startDate: z.string().optional(),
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

export type QuerySystemLogsInputType = z.TypeOf<
  typeof QuerySystemLogsInputSchema
>;
