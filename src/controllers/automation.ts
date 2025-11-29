import { Request, Response } from 'express';
import * as provider from '../providers/automationProvider';
import {
  sendSuccess,
  sendCreated,
  sendNotFound,
  sendBadRequest,
  sendPaginated,
} from '../utils/response';
import {
  CreateAutomationInputSchema,
  UpdateAutomationInputSchema,
  QueryAutomationsInputSchema,
} from '../schemValidations/automation.schema';

/**
 * @openapi
 * /api/automations:
 *   post:
 *     summary: Create an automation
 *     tags:
 *       - Automations
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       201:
 *         description: Automation created
 */
export const createAutomation = async (req: Request, res: Response) => {
  try {
    const validated = CreateAutomationInputSchema.parse(req.body);
    const automation = await provider.createAutomation(validated);
    return sendCreated(
      res,
      automation,
      'Tạo automation thành công',
      'Automation created'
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
 * /api/automations:
 *   get:
 *     summary: List automations
 *     tags:
 *       - Automations
 *     parameters:
 *       - in: query
 *         name: userId
 *         schema:
 *           type: string
 *       - in: query
 *         name: isEnabled
 *         schema:
 *           type: boolean
 *     responses:
 *       200:
 *         description: List of automations
 */
export const listAutomations = async (req: Request, res: Response) => {
  try {
    const validated = QueryAutomationsInputSchema.parse(req.query);
    const result = await provider.findAutomations(validated);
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
      'Lấy danh sách automations',
      'Automations retrieved',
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
 * /api/automations/{id}:
 *   get:
 *     summary: Get automation by id
 *     tags:
 *       - Automations
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Automation object
 */
export const getAutomation = async (req: Request, res: Response) => {
  const { id } = req.params;
  const a = await provider.getAutomationById(id);
  if (!a)
    return sendNotFound(
      res,
      'Không tìm thấy automation',
      'Automation not found'
    );
  return sendSuccess(res, a);
};

/**
 * @openapi
 * /api/automations/{id}:
 *   put:
 *     summary: Update automation by id
 *     tags:
 *       - Automations
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 */
export const updateAutomation = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const validated = UpdateAutomationInputSchema.parse(req.body);
    const updated = await provider.updateAutomationById(id, validated);
    return sendSuccess(
      res,
      updated,
      'Cập nhật automation thành công',
      'Automation updated'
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
 * /api/automations/{id}:
 *   delete:
 *     summary: Soft-delete automation by id
 *     tags:
 *       - Automations
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 */
export const deleteAutomation = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    await provider.softDeleteAutomationById(id);
    return sendSuccess(
      res,
      { success: true },
      'Xóa automation thành công',
      'Automation deleted'
    );
  } catch (err: any) {
    return sendBadRequest(
      res,
      err.message || 'Lỗi',
      err.message || 'Bad request'
    );
  }
};
