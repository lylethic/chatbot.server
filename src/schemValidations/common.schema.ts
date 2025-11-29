import z from 'zod';

/**
 * Data response schema
 * - data: any
 * - message: string
 * - message_en: string
 * - httpStatus: number
 */
export const ResSchema = z
  .object({
    httpStatus: z.number().int(),
    message: z.string(),
    message_en: z.string(),
    data: z.any(),
  })
  .strict();

export type ResType = z.TypeOf<typeof ResSchema>;

/**
 * Paginated response schema
 * - data:
 *    - collection: any[]
 */
export const ResponseSchema = z
  .object({
    httpStatus: z.number().int(),
    message: z.string(),
    message_en: z.string(),
    data: z.object({
      collection: z.array(z.any()),
      // Pages removed in favor of cursor based pagination
      // page: z.number().nullable(),
      // pageSize: z.number().int(),
      // Optional cursor fields for keyset pagination
      nextCursor: z.string().nullable().optional(),
      prevCursor: z.string().nullable().optional(),
    }),
  })
  .strict();

export type ResponseType = z.TypeOf<typeof ResponseSchema>;
