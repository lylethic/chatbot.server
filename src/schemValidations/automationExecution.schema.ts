import z from 'zod';

/**
 * Create automation execution input schema
 */
export const CreateAutomationExecutionInputSchema = z
  .object({
    automationId: z.string().length(36, 'Automation ID phải là UUID hợp lệ'),
    status: z
      .enum(['success', 'failed', 'running', 'pending'])
      .default('pending'),
    duration: z.number().int().min(0).optional(), // milliseconds
    errorMessage: z.string().optional(),
    actionsExecuted: z.any().optional(), // JSON array
  })
  .strict();

export type CreateAutomationExecutionInputType = z.TypeOf<
  typeof CreateAutomationExecutionInputSchema
>;

/**
 * Update automation execution input schema
 */
export const UpdateAutomationExecutionInputSchema = z
  .object({
    status: z.enum(['success', 'failed', 'running', 'pending']).optional(),
    duration: z.number().int().min(0).optional(),
    errorMessage: z.string().optional(),
    actionsExecuted: z.any().optional(),
  })
  .strict();

export type UpdateAutomationExecutionInputType = z.TypeOf<
  typeof UpdateAutomationExecutionInputSchema
>;

/**
 * Query automation executions input schema
 */
export const QueryAutomationExecutionsInputSchema = z.object({
  automationId: z.string().length(36).optional(),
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

export type QueryAutomationExecutionsInputType = z.TypeOf<
  typeof QueryAutomationExecutionsInputSchema
>;
