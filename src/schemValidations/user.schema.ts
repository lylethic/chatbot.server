import z from 'zod';

/**
 * Create user input schema
 */
export const CreateUserInputSchema = z
  .object({
    email: z.string().email('Email không hợp lệ'),
    username: z.string().min(3, 'Username phải có ít nhất 3 ký tự').max(100),
    passwordHash: z.string().min(1, 'Password hash là bắt buộc'),
    fullName: z.string().max(255).optional(),
    avatar: z.string().max(500).optional(),
    language: z.string().max(10).default('vi-VN'),
    timezone: z.string().max(50).default('Asia/Ho_Chi_Minh'),
    isActive: z.boolean().default(true),
    roleId: z.string().length(36).optional(),
  })
  .strict();

export type CreateUserInputType = z.TypeOf<typeof CreateUserInputSchema>;

/**
 * Update user input schema
 */
export const UpdateUserInputSchema = z
  .object({
    email: z.string().email('Email không hợp lệ').optional(),
    username: z.string().min(3).max(100).optional(),
    passwordHash: z.string().optional(),
    fullName: z.string().max(255).optional(),
    avatar: z.string().max(500).optional(),
    language: z.string().max(10).optional(),
    timezone: z.string().max(50).optional(),
    isActive: z.boolean().optional(),
    roleId: z.string().length(36).optional().nullable(),
  })
  .strict();

export type UpdateUserInputType = z.TypeOf<typeof UpdateUserInputSchema>;

/**
 * Query users input schema
 */
export const QueryUsersInputSchema = z.object({
  limit: z
    .string()
    .optional()
    .transform((val) => (val ? parseInt(val, 10) : 20)),
  orderBy: z.string().optional(),
  q: z.string().optional(), // search query
  isDeleted: z
    .string()
    .optional()
    .transform((val) => val === 'true'),
  isActive: z
    .string()
    .optional()
    .transform((val) => val === 'true'),
  roleId: z.string().length(36).optional(),
  // Cursor-based pagination fields
  after: z.string().optional(),
  before: z.string().optional(),
  cursor: z.string().optional(),
});

export type QueryUsersInputType = z.TypeOf<typeof QueryUsersInputSchema>;
