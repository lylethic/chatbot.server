import { Request, Response } from 'express';
import * as provider from '../providers/analyticsProvider';
import {
  sendSuccess,
  sendCreated,
  sendNotFound,
  sendBadRequest,
  sendPaginated,
} from '../utils/response';
import {
  CreateAnalyticsInputSchema,
  UpdateAnalyticsInputSchema,
  QueryAnalyticsInputSchema,
} from '../schemValidations/analytics.schema';

/**
 * @openapi
 * /api/analytics:
 *   post:
 *     summary: Create analytics entry
 *     tags:
 *       - Analytics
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
export const createAnalytics = async (req: Request, res: Response) => {
  try {
    const validated = CreateAnalyticsInputSchema.parse(req.body);
    const item = await provider.createAnalytics(validated);
    return sendCreated(
      res,
      item,
      'Tạo analytics thành công',
      'Analytics created'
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
 * /api/analytics:
 *   get:
 *     summary: List analytics
 *     tags:
 *       - Analytics
 *     parameters:
 *       - in: query
 *         name: userId
 *       - in: query
 */
export const listAnalytics = async (req: Request, res: Response) => {
  try {
    const validated = QueryAnalyticsInputSchema.parse(req.query);
    const result = await provider.findAnalytics(validated);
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
      'Lấy danh sách analytics',
      'Analytics retrieved',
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
 * /api/analytics/{id}:
 *   get:
 *     summary: Get analytics by id
 *     tags:
 *       - Analytics
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: object
 */
export const getAnalytics = async (req: Request, res: Response) => {
  const { id } = req.params;
  const item = await provider.getAnalyticsById(id);
  if (!item)
    return sendNotFound(res, 'Không tìm thấy analytics', 'Analytics not found');
  return sendSuccess(res, item);
};

/**
 * @openapi
 * /api/analytics/{id}:
 *   put:
 *     summary: Update analytics by id
 *     tags:
 *       - Analytics
 *     parameters:
 *       - in: path
 */
export const updateAnalytics = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const validated = UpdateAnalyticsInputSchema.parse(req.body);
    const updated = await provider.updateAnalyticsById(id, validated);
    return sendSuccess(
      res,
      updated,
      'Cập nhật analytics thành công',
      'Analytics updated'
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
 * /api/analytics/{id}:
 *   delete:
 *     summary: Soft delete analytics entry
 *     tags:
 *       - Analytics
 *     parameters:
 *       - in: path
 *         name: id
 */
export const deleteAnalytics = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    await provider.softDeleteAnalyticsById(id);
    return sendSuccess(
      res,
      { success: true },
      'Xóa analytics thành công',
      'Analytics deleted'
    );
  } catch (err: any) {
    return sendBadRequest(
      res,
      err.message || 'Lỗi',
      err.message || 'Bad request'
    );
  }
};
