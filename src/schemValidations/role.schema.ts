import z from 'zod';

/**
 * Create role input schema
 */
export const CreateRoleInputSchema = z
  .object({
    name: z.string().min(1, 'Tên vai trò là bắt buộc').max(50),
    description: z.string().max(255).optional(),
    isActive: z.boolean().optional().default(true),
  })
  .strict();

export type CreateRoleInputType = z.TypeOf<typeof CreateRoleInputSchema>;

/**
 * Update role input schema
 */
export const UpdateRoleInputSchema = z
  .object({
    name: z.string().max(50).optional(),
    description: z.string().max(255).optional(),
    isActive: z.boolean().optional(),
  })
  .strict();

export type UpdateRoleInputType = z.TypeOf<typeof UpdateRoleInputSchema>;

/**
 * Query roles input schema
 */
export const QueryRolesInputSchema = z.object({
  // Pagination
  limit: z
    .string()
    .optional()
    .transform((val) => (val ? parseInt(val, 10) : 20)),
  orderBy: z.string().optional(),
  // Cursor-based pagination using UUIDv7 - pass `after` to fetch items after this id (forward), or `before` for backwards
  after: z.string().optional(),
  before: z.string().optional(),
  cursor: z.string().optional(), // alias to `after`

  // Filter fields
  name: z.string().optional(),
  description: z.string().optional(),
  isActive: z
    .string()
    .optional()
    .transform((val) => (val !== undefined ? val === 'true' : undefined)),

  // Generic search across all string fields
  q: z.string().optional(),
});

export type QueryRolesInputType = z.TypeOf<typeof QueryRolesInputSchema>;

// Legacy exports for backward compatibility
export const RoleCreateSchema = CreateRoleInputSchema;
export const RoleListQuerySchema = QueryRolesInputSchema;
