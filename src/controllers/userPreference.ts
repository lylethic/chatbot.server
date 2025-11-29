import { Request, Response } from 'express';
import * as provider from '../providers/userPreferenceProvider';
import {
  sendSuccess,
  sendCreated,
  sendNotFound,
  sendBadRequest,
  sendPaginated,
} from '../utils/response';
import {
  UpsertUserPreferenceInputSchema,
  QueryUserPreferencesInputSchema,
} from '../schemValidations/userPreference.schema';

/**
 * @openapi
 * /api/user-preferences:
 *   post:
 *     summary: Create a user preference
 *     tags:
 *       - UserPreferences
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       201:
 *         description: created
 */
export const createUserPreference = async (req: Request, res: Response) => {
  try {
    const validated = UpsertUserPreferenceInputSchema.parse(req.body);
    const pref = await provider.createUserPreference(validated);
    return sendCreated(
      res,
      pref,
      'Tạo user preference thành công',
      'UserPreference created'
    );
  } catch (err: any) {
    return sendBadRequest(
      res,
      err.message || 'Lỗi',
      err.message || 'Bad request'
    );
  }
};

export const listUserPreferences = async (req: Request, res: Response) => {
  try {
    const validated = QueryUserPreferencesInputSchema.parse(req.query);
    const result = await provider.findUserPreferences(validated);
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
      collection,
      'Lấy danh sách user preferences',
      'UserPreferences retrieved',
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
 * /api/user-preferences/{id}:
 *   get:
 *     summary: Get user preference by id
 *     tags:
 *       - UserPreferences
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: preference
 */
export const getUserPreference = async (req: Request, res: Response) => {
  const { id } = req.params;
  const p = await provider.getUserPreferenceById(id);
  if (!p)
    return sendNotFound(
      res,
      'Không tìm thấy user preference',
      'UserPreference not found'
    );
  return sendSuccess(res, p);
};

/**
 * @openapi
 * /api/user-preferences/{id}:
 *   put:
 *     summary: Update user preference by id
 *     tags:
 *       - UserPreferences
 *     parameters:
 *       - in: path
 */
export const updateUserPreference = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const validated = UpsertUserPreferenceInputSchema.partial().parse(req.body);
    const updated = await provider.updateUserPreferenceById(id, validated);
    return sendSuccess(
      res,
      updated,
      'Cập nhật user preference thành công',
      'UserPreference updated'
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
 * /api/user-preferences/{id}:
 *   delete:
 *     summary: Soft delete user preference
 *     tags:
 *       - UserPreferences
 *     parameters:
 *       - in: path
 *         name: id
 */
export const deleteUserPreference = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    await provider.softDeleteUserPreferenceById(id);
    return sendSuccess(
      res,
      { success: true },
      'Xóa user preference thành công',
      'UserPreference deleted'
    );
  } catch (err: any) {
    return sendBadRequest(
      res,
      err.message || 'Lỗi',
      err.message || 'Bad request'
    );
  }
};
