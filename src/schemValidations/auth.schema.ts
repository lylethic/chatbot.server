import z from 'zod';

/**
 * Register input schema
 */
export const RegisterInputSchema = z
  .object({
    email: z.string().email('Email không hợp lệ'),
    username: z.string().min(3, 'Username phải có ít nhất 3 ký tự').max(100),
    password: z.string().min(6, 'Password phải có ít nhất 6 ký tự'),
    fullName: z.string().max(255).optional(),
    language: z.string().max(10).default('vi-VN'),
    timezone: z.string().max(50).default('Asia/Ho_Chi_Minh'),
    roleId: z.string().length(36).optional(),
  })
  .strict();

export type RegisterInputType = z.TypeOf<typeof RegisterInputSchema>;

/**
 * Login input schema
 */
export const LoginInputSchema = z
  .object({
    identifier: z.string().min(1, 'Email hoặc username là bắt buộc'), // email or username
    password: z.string().min(1, 'Password là bắt buộc'),
  })
  .strict();

export type LoginInputType = z.TypeOf<typeof LoginInputSchema>;
