import z from 'zod';

/**
 * Create app integration input schema
 */
export const CreateAppIntegrationInputSchema = z
  .object({
    userId: z.string().length(36, 'User ID phải là UUID hợp lệ'),
    appName: z.string().min(1, 'App name là bắt buộc').max(100),
    status: z.enum(['connected', 'disconnected', 'error']).default('connected'),
    apiKey: z.string().optional(),
    refreshToken: z.string().optional(),
    permissions: z.any(), // JSON array of permissions
    shortcuts: z.any().optional(), // JSON
  })
  .strict();

export type CreateAppIntegrationInputType = z.TypeOf<
  typeof CreateAppIntegrationInputSchema
>;

/**
 * Update app integration input schema
 */
export const UpdateAppIntegrationInputSchema = z
  .object({
    appName: z.string().max(100).optional(),
    status: z.enum(['connected', 'disconnected', 'error']).optional(),
    apiKey: z.string().optional(),
    refreshToken: z.string().optional(),
    permissions: z.any().optional(),
    shortcuts: z.any().optional(),
  })
  .strict();

export type UpdateAppIntegrationInputType = z.TypeOf<
  typeof UpdateAppIntegrationInputSchema
>;

/**
 * Query app integrations input schema
 */
export const QueryAppIntegrationsInputSchema = z.object({
  userId: z.string().length(36).optional(),
  appName: z.string().optional(),
  status: z.string().optional(),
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

export type QueryAppIntegrationsInputType = z.TypeOf<
  typeof QueryAppIntegrationsInputSchema
>;
