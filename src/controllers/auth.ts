import { Request, Response } from 'express';
import { registerUser, loginUser } from '../providers/authProvider';
import { sendCreated, sendBadRequest, sendSuccess } from '../utils/response';
import {
  RegisterInputSchema,
  LoginInputSchema,
} from '../schemValidations/auth.schema';

/**
 * @openapi
 * /api/auth/register:
 *   post:
 *    summary: Register a new user
 *    tags:
 *      - Auth
 *    requestBody:
 *      required: true
 *      content:
 *        application/json:
 *          schema:
 *            type: object
 *            required: [email, username, password]
 *            properties:
 *              email:
 *                type: string
 *              username:
 *                type: string
 *              password:
 *                type: string
 *              fullName:
 *                type: string
 *              language:
 *                type: string
 *              timezone:
 *                type: string
 *              roleId:
 *                type: string
 *    responses:
 *      201:
 *        description: User registered
 */
export const register = async (req: Request, res: Response) => {
  try {
    const validated = RegisterInputSchema.parse(req.body);
    const user = await registerUser(validated);
    // Do not return passwordHash
    const { passwordHash, ...u } = user as any;
    // Auto-generate token on register
    const jwtLib = await import('jsonwebtoken');
    const getJwtSecret = (await import('../utils/jwt')).default;
    const token = jwtLib.sign(
      { id: u.id, email: u.email, role: u.role?.name || 'user' },
      getJwtSecret(),
      { expiresIn: '7d' }
    );
    return sendCreated(
      res,
      { user: u, token },
      'Tạo người dùng thành công',
      'User created'
    );
  } catch (err: any) {
    return sendBadRequest(
      res,
      err?.message || 'Lỗi',
      err?.message || 'Bad request'
    );
  }
};

/**
 * @openapi
 * /api/auth/login:
 *  post:
 *   summary: Login user
 *  tags:
 *    - Auth
 *  requestBody:
 *   required: true
 *   content:
 *    application/json:
 *     schema:
 *       type: object
 *       required: [identifier, password]
 *       properties:
 *         identifier:
 *           type: string
 *           description: Email or username
 *         password:
 *           type: string
 *  responses:
 *    200:
 *     description: Login success
 */
export const login = async (req: Request, res: Response) => {
  try {
    const validated = LoginInputSchema.parse(req.body);
    const { user, token } = await loginUser(validated);
    const { passwordHash, ...u } = user as any;
    return sendSuccess(
      res,
      { user: u, token },
      'Đăng nhập thành công',
      'Login success'
    );
  } catch (err: any) {
    return sendBadRequest(
      res,
      err?.message || 'Lỗi',
      err?.message || 'Bad request'
    );
  }
};

/**
 * @openapi
 * /api/auth/me:
 *  get:
 *  summary: Get current authenticated user
 * tags:
 *   - Auth
 * responses:
 *   200:
 *    description: Current user
 */
export const me = async (req: Request, res: Response) => {
  const user = (req as any).user;
  if (!user) return sendBadRequest(res, 'Not authenticated');
  // load full user from db to return extended fields
  const prisma = await import('../config/prisma').then((m) => m.default || m);
  const userFull = await prisma.user.findUnique({ where: { id: user.id } });
  if (!userFull) return sendBadRequest(res, 'Not authenticated');
  const { passwordHash, ...u } = userFull as any;
  return sendSuccess(res, u, 'Current user', 'Current user');
};
