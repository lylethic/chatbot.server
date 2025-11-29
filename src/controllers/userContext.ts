import { Request, Response } from 'express';
import * as provider from '../providers/userContextProvider';
import {
  sendSuccess,
  sendCreated,
  sendNotFound,
  sendBadRequest,
  sendPaginated,
} from '../utils/response';
import {
  CreateUserContextInputSchema,
  UpdateUserContextInputSchema,
  QueryUserContextsInputSchema,
} from '../schemValidations/userContext.schema';

/**
 * @openapi
 * /api/user-contexts:
 *   post:
 *     summary: Create user context
 *     tags:
 *       - UserContexts
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       201:
 *         description: Created
 */
export const createUserContext = async (req: Request, res: Response) => {
  try {
    const validated = CreateUserContextInputSchema.parse(req.body);
    const ctx = await provider.createUserContext(validated);
    return sendCreated(
      res,
      ctx,
      'Tạo user context thành công',
      'UserContext created'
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
 * /api/user-contexts:
 *   get:
 *     summary: List user contexts
 *     tags:
 *       - UserContexts
 *     parameters:
 *       - in: query
 *
 */
export const listUserContexts = async (req: Request, res: Response) => {
  try {
    const validated = QueryUserContextsInputSchema.parse(req.query);
    const result = await provider.findUserContexts(validated);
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
      'Lấy danh sách user contexts',
      'UserContexts retrieved',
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
 * /api/user-contexts/{id}:
 *   get:
 *     summary: Get user context by id
 *     tags:
 *       - UserContexts
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: User context object
 */
export const getUserContext = async (req: Request, res: Response) => {
  const { id } = req.params;
  const item = await provider.getUserContextById(id);
  if (!item)
    return sendNotFound(
      res,
      'Không tìm thấy user context',
      'UserContext not found'
    );
  return sendSuccess(res, item);
};

/**
 * @openapi
 * /api/user-contexts/{id}:
 *   put:
 *     summary: Update user context by id
 */
export const updateUserContext = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const validated = UpdateUserContextInputSchema.parse(req.body);
    const updated = await provider.updateUserContextById(id, validated);
    return sendSuccess(
      res,
      updated,
      'Cập nhật user context thành công',
      'UserContext updated'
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
 * /api/user-contexts/{id}:
 *   delete:
 *     summary: Soft delete user context by id
 *     tags:
 *       - UserContexts
 *     parameters:
 *       - in: path
 *         name: id
 */
export const deleteUserContext = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    await provider.softDeleteUserContextById(id);
    return sendSuccess(
      res,
      { success: true },
      'Xóa user context thành công',
      'UserContext deleted'
    );
  } catch (err: any) {
    return sendBadRequest(
      res,
      err.message || 'Lỗi',
      err.message || 'Bad request'
    );
  }
};
