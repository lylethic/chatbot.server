import z from 'zod';

/**
 * Create analytics input schema
 */
export const CreateAnalyticsInputSchema = z
  .object({
    userId: z.string().length(36, 'User ID phải là UUID hợp lệ'),
    date: z.string().datetime('Date phải là ISO datetime'),
    totalInteractions: z.number().int().min(0).default(0),
    voiceCommands: z.number().int().min(0).default(0),
    textCommands: z.number().int().min(0).default(0),
    successRate: z.number().min(0).max(100).default(0),
    avgResponseTime: z.number().min(0).default(0),
    mostUsedFeatures: z.any().optional(), // JSON
    errorCount: z.number().int().min(0).default(0),
  })
  .strict();

export type CreateAnalyticsInputType = z.TypeOf<
  typeof CreateAnalyticsInputSchema
>;

/**
 * Update analytics input schema
 */
export const UpdateAnalyticsInputSchema = z
  .object({
    totalInteractions: z.number().int().min(0).optional(),
    voiceCommands: z.number().int().min(0).optional(),
    textCommands: z.number().int().min(0).optional(),
    successRate: z.number().min(0).max(100).optional(),
    avgResponseTime: z.number().min(0).optional(),
    mostUsedFeatures: z.any().optional(),
    errorCount: z.number().int().min(0).optional(),
  })
  .strict();

export type UpdateAnalyticsInputType = z.TypeOf<
  typeof UpdateAnalyticsInputSchema
>;

/**
 * Query analytics input schema
 */
export const QueryAnalyticsInputSchema = z.object({
  userId: z.string().length(36).optional(),
  startDate: z.string().optional(), // filter by date range
  endDate: z.string().optional(),
  page: z
    .string()
    .optional()
    .transform((val) => (val ? parseInt(val, 10) : 1)),
  pageSize: z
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

export type QueryAnalyticsInputType = z.TypeOf<
  typeof QueryAnalyticsInputSchema
>;
