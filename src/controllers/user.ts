import { Request, Response } from 'express';
import * as provider from '../providers/userProvider';
import {
  sendSuccess,
  sendCreated,
  sendNotFound,
  sendBadRequest,
  sendForbidden,
  sendPaginated,
} from '../utils/response';
import {
  CreateUserInputSchema,
  UpdateUserInputSchema,
  QueryUsersInputSchema,
} from '../schemValidations/user.schema';

/**
 * @openapi
 * /api/users:
 *   post:
 *     summary: Create a user
 *     tags:
 *       - Users
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               username:
 *                 type: string
 *               passwordHash:
 *                 type: string
 *     responses:
 *       201:
 *         description: User created
 */
export const createUser = async (req: Request, res: Response) => {
  try {
    const validated = CreateUserInputSchema.parse(req.body);
    const user = await provider.createUser(validated);
    return sendCreated(res, user, 'Tạo người dùng thành công', 'User created');
  } catch (err: any) {
    return sendBadRequest(
      res,
      err.message || 'Lỗi',
      err.message || 'Bad request'
    );
  }
};

/**
 * @openapi
 * /api/users:
 *   get:
 *     summary: List users
 *     tags:
 *       - Users
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: pageSize
 *         schema:
 *           type: integer
 *       - in: query
 *         name: orderBy
 *         schema:
 *           type: string
 *       - in: query
 *         name: q
 *         schema:
 *           type: string
 *       - in: query
 *         name: isDeleted
 *         schema:
 *           type: boolean
 *       - in: query
 *         name: isActive
 *         schema:
 *           type: boolean
 *     responses:
 *       200:
 *         description: List of users
 */

export const listUsers = async (req: Request, res: Response) => {
  try {
    const validated = QueryUsersInputSchema.parse(req.query);
    const result = await provider.findUsers(validated);
    const collection = result;
    const nextCursor =
      collection && collection.length
        ? (collection[collection.length - 1] as any).id ?? null
        : null;
    const prevCursor =
      collection && collection.length
        ? (collection[0] as any).id ?? null
        : null;
    return sendPaginated(
      res,
      result,
      'Lấy danh sách người dùng thành công',
      'Users list retrieved',
      200,
      nextCursor,
      prevCursor
    );
  } catch (err: any) {
    return sendBadRequest(
      res,
      err.message || 'Lỗi',
      err.message || 'Bad request'
    );
  }
};

/**
 * @openapi
 * /api/users/{id}:
 *   get:
 *     summary: Get a user by ID
 *     tags:
 *       - Users
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
    return sendPaginated(
      res,
       result,
      result.total,
      'Lấy danh sách người dùng thành công',
      'Users list retrieved',
      200,
      nextCursor,
      prevCursor
    );
  if (!user)
    return sendNotFound(res, 'Không tìm thấy người dùng', 'User not found');
  return sendSuccess(res, user);
};

/**
 * @openapi
 * /api/users/{id}:
 *   put:
 *     summary: Update a user by ID
 *     tags:
 *       - Users
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Updated user
 */

export const updateUser = async (req: Request, res: Response) => {
  const { id } = req.params;
  const authUser = (req as any).user;
  if (!authUser) return sendBadRequest(res, 'Unauthorized');
  if (authUser.id !== id && authUser.role !== 'admin')
    return sendForbidden(res, 'Không có quyền', 'Forbidden');
  try {
    const validated = UpdateUserInputSchema.parse(req.body);
    const updated = await provider.updateUserById(id, validated);
    return sendSuccess(
      res,
      updated,
      'Cập nhật người dùng thành công',
      'User updated'
    );
  } catch (err: any) {
    return sendBadRequest(
      res,
      err.message || 'Lỗi',
      err.message || 'Bad request'
    );
  }
};

/**
 * @openapi
 * /api/users/{id}:
 *   delete:
 *     summary: Delete a user (soft delete)
 *     tags:
 *       - Users
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Success
 */

export const deleteUser = async (req: Request, res: Response) => {
  const { id } = req.params;
  const authUser = (req as any).user;
  if (!authUser) return sendBadRequest(res, 'Unauthorized');
  if (authUser.id !== id && authUser.role !== 'admin')
    return sendForbidden(res, 'Không có quyền', 'Forbidden');
  try {
    await provider.softDeleteUserById(id);
    return sendSuccess(
      res,
      { success: true },
      'Xóa người dùng thành công',
      'User deleted'
    );
  } catch (err: any) {
    return sendBadRequest(res, err.message || 'Lỗi');
  }
};
