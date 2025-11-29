import z from 'zod';

/**
 * Create conversation input schema
 */
export const CreateConversationInputSchema = z
  .object({
    userId: z.string().length(36, 'User ID phải là UUID hợp lệ'),
    sessionId: z.string().max(100, 'Session ID không được quá 100 ký tự'),
    userMessage: z.string().min(1, 'User message là bắt buộc'),
    aiResponse: z.string().min(1, 'AI response là bắt buộc'),
    inputType: z.enum(['text', 'voice']).default('text'),
    audioFilePath: z.string().max(500).optional(),
    intentName: z.string().max(100).optional(),
    confidence: z.number().min(0).max(1).optional(),
    entities: z.any().optional(), // JSON
    actionsTaken: z.any().optional(), // JSON
    language: z.string().max(10).default('vi'),
    sentiment: z.string().max(20).optional(),
  })
  .strict();

export type CreateConversationInputType = z.TypeOf<
  typeof CreateConversationInputSchema
>;

/**
 * Update conversation input schema
 */
export const UpdateConversationInputSchema = z
  .object({
    sessionId: z.string().max(100).optional(),
    userMessage: z.string().optional(),
    aiResponse: z.string().optional(),
    inputType: z.enum(['text', 'voice']).optional(),
    audioFilePath: z.string().max(500).optional(),
    intentName: z.string().max(100).optional(),
    confidence: z.number().min(0).max(1).optional(),
    entities: z.any().optional(),
    actionsTaken: z.any().optional(),
    language: z.string().max(10).optional(),
    sentiment: z.string().max(20).optional(),
  })
  .strict();

export type UpdateConversationInputType = z.TypeOf<
  typeof UpdateConversationInputSchema
>;

/**
 * Query conversations input schema
 */
export const QueryConversationsInputSchema = z.object({
  userId: z.string().length(36).optional(),
  sessionId: z.string().optional(),
  limit: z
    .string()
    .optional()
    .transform((val) => (val ? parseInt(val, 10) : 20)),
  orderBy: z.string().optional(),
  intentName: z.string().optional(),
  language: z.string().optional(),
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

export type QueryConversationsInputType = z.TypeOf<
  typeof QueryConversationsInputSchema
>;
