import { Request, Response } from 'express';
import * as provider from '../providers/appIntegrationProvider';
import {
  sendSuccess,
  sendCreated,
  sendNotFound,
  sendBadRequest,
  sendPaginated,
} from '../utils/response';
import {
  CreateAppIntegrationInputSchema,
  UpdateAppIntegrationInputSchema,
  QueryAppIntegrationsInputSchema,
} from '../schemValidations/appIntegration.schema';

/**
 * @openapi
 * /api/app-integrations:
 *   post:
 *     summary: Create app integration
 *     tags:
 *       - AppIntegrations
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
export const createAppIntegration = async (req: Request, res: Response) => {
  try {
    const validated = CreateAppIntegrationInputSchema.parse(req.body);
    const item = await provider.createAppIntegration(validated);
    return sendCreated(
      res,
      item,
      'Tạo app integration thành công',
      'AppIntegration created'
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
 * /api/app-integrations:
 *   get:
 *     summary: List app integrations
 *     tags:
 *       - AppIntegrations
 *     parameters:
 *       - in: query
 *         name: userId
 *       - in: query
 *         name: appName
 *     responses:
 *       200:
 *         description: list
 */
export const listAppIntegrations = async (req: Request, res: Response) => {
  try {
    const validated = QueryAppIntegrationsInputSchema.parse(req.query);
    const result = await provider.findAppIntegrations(validated);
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
      'Lấy danh sách app integrations',
      'AppIntegrations retrieved',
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
 * /api/app-integrations/{id}:
 *   get:
 *     summary: Get app integration by id
 *     tags:
 *       - AppIntegrations
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: Object
 */
export const getAppIntegration = async (req: Request, res: Response) => {
  const { id } = req.params;
  const item = await provider.getAppIntegrationById(id);
  if (!item)
    return sendNotFound(
      res,
      'Không tìm thấy app integration',
      'AppIntegration not found'
    );
  return sendSuccess(res, item);
};

/**
 * @openapi
 * /api/app-integrations/{id}:
 *   put:
 *     summary: Update app integration by id
 *     tags:
 *       - AppIntegrations
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Updated
 */
export const updateAppIntegration = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const validated = UpdateAppIntegrationInputSchema.parse(req.body);
    const updated = await provider.updateAppIntegrationById(id, validated);
    return sendSuccess(
      res,
      updated,
      'Cập nhật app integration thành công',
      'AppIntegration updated'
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
 * /api/app-integrations/{id}:
 *   delete:
 *     summary: Soft delete app integration
 *     tags:
 *       - AppIntegrations
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: Deleted
 */
export const deleteAppIntegration = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    await provider.softDeleteAppIntegrationById(id);
    return sendSuccess(
      res,
      { success: true },
      'Xóa app integration thành công',
      'AppIntegration deleted'
    );
  } catch (err: any) {
    return sendBadRequest(
      res,
      err.message || 'Lỗi',
      err.message || 'Bad request'
    );
  }
};
