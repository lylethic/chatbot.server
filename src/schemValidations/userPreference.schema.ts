import z from 'zod';

/**
 * Create/Update user preference input schema
 */
export const UpsertUserPreferenceInputSchema = z
  .object({
    userId: z.string().length(36, 'User ID phải là UUID hợp lệ'),
    voiceId: z.string().max(50).default('female_01'),
    speechSpeed: z.number().min(0.5).max(2.0).default(1.0),
    micSensitivity: z.number().min(0).max(1).default(0.8),
    wakeWord: z.string().max(100).default('hey assistant'),
    theme: z.enum(['light', 'dark', 'auto']).default('dark'),
    notificationEnabled: z.boolean().default(true),
    autoLaunchOnStartup: z.boolean().default(false),
    privacyMode: z.boolean().default(false),
    hotkeyActivate: z.string().max(50).optional(),
  })
  .strict();

export type UpsertUserPreferenceInputType = z.TypeOf<
  typeof UpsertUserPreferenceInputSchema
>;

/**
 * Query user preferences input schema
 */
export const QueryUserPreferencesInputSchema = z.object({
  userId: z.string().length(36).optional(),
  limit: z
    .string()
    .optional()
    .transform((val) => (val ? parseInt(val, 10) : 20)),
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

export type QueryUserPreferencesInputType = z.TypeOf<
  typeof QueryUserPreferencesInputSchema
>;
