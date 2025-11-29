import z from 'zod';

/**
 * Create knowledge base input schema
 */
export const CreateKnowledgeInputSchema = z
  .object({
    userId: z.string().length(36, 'User ID phải là UUID hợp lệ'),
    type: z.string().max(50, 'Type là bắt buộc').min(1), // note, document, faq, etc
    title: z.string().min(1, 'Tiêu đề là bắt buộc').max(500),
    content: z.string().min(1, 'Nội dung là bắt buộc'),
    summary: z.string().optional(),
    tags: z.any().optional(), // JSON array
    embedding: z.any().optional(), // JSON vector embedding
    source: z.string().max(1000).optional(),
    language: z.string().max(10).default('vi'),
    isIndexed: z.boolean().default(false),
  })
  .strict();

export type CreateKnowledgeInputType = z.TypeOf<
  typeof CreateKnowledgeInputSchema
>;

/**
 * Update knowledge base input schema
 */
export const UpdateKnowledgeInputSchema = z
  .object({
    type: z.string().max(50).optional(),
    title: z.string().max(500).optional(),
    content: z.string().optional(),
    summary: z.string().optional(),
    tags: z.any().optional(),
    embedding: z.any().optional(),
    source: z.string().max(1000).optional(),
    language: z.string().max(10).optional(),
    isIndexed: z.boolean().optional(),
  })
  .strict();

export type UpdateKnowledgeInputType = z.TypeOf<
  typeof UpdateKnowledgeInputSchema
>;

/**
 * Query knowledge base input schema
 */
export const QueryKnowledgeInputSchema = z.object({
  userId: z.string().length(36).optional(),
  type: z.string().optional(),
  q: z.string().optional(), // search query
  language: z.string().optional(),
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

export type QueryKnowledgeInputType = z.TypeOf<
  typeof QueryKnowledgeInputSchema
>;
