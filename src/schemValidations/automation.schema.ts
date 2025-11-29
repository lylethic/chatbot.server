import z from 'zod';

/**
 * Create automation input schema
 */
export const CreateAutomationInputSchema = z
  .object({
    userId: z.string().length(36, 'User ID phải là UUID hợp lệ'),
    name: z.string().min(1, 'Tên là bắt buộc').max(255),
    description: z.string().optional(),
    isEnabled: z.boolean().default(true),
    triggerType: z.string().max(50, 'Trigger type là bắt buộc').min(1),
    triggerConfig: z.any(), // JSON
    actions: z.any(), // JSON array of actions
    conditions: z.any().optional(), // JSON
  })
  .strict();

export type CreateAutomationInputType = z.TypeOf<
  typeof CreateAutomationInputSchema
>;

/**
 * Update automation input schema
 */
export const UpdateAutomationInputSchema = z
  .object({
    name: z.string().max(255).optional(),
    description: z.string().optional(),
    isEnabled: z.boolean().optional(),
    triggerType: z.string().max(50).optional(),
    triggerConfig: z.any().optional(),
    actions: z.any().optional(),
    conditions: z.any().optional(),
  })
  .strict();

export type UpdateAutomationInputType = z.TypeOf<
  typeof UpdateAutomationInputSchema
>;

/**
 * Query automations input schema
 */
export const QueryAutomationsInputSchema = z.object({
  userId: z.string().length(36).optional(),
  isEnabled: z
    .string()
    .optional()
    .transform((val) => val === 'true'),
  triggerType: z.string().optional(),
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

export type QueryAutomationsInputType = z.TypeOf<
  typeof QueryAutomationsInputSchema
>;
