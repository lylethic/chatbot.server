import { Request, Response } from 'express';
import * as provider from '../providers/systemLogProvider';
import {
  sendSuccess,
  sendCreated,
  sendNotFound,
  sendBadRequest,
  sendPaginated,
} from '../utils/response';
import {
  CreateSystemLogInputSchema,
  QuerySystemLogsInputSchema,
} from '../schemValidations/systemLog.schema';

/**
 * @openapi
 * /api/system-logs:
 *   post:
 *     summary: Create system log
 *     tags:
 *       - SystemLogs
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
export const createSystemLog = async (req: Request, res: Response) => {
  try {
    const validated = CreateSystemLogInputSchema.parse(req.body);
    const item = await provider.createSystemLog(validated);
    return sendCreated(
      res,
      item,
      'Tạo log hệ thống thành công',
      'SystemLog created'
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
 * /api/system-logs:
 *   get:
 *     summary: List system logs
 *     tags:
 *       - SystemLogs
 *     parameters:
 *       - in: query
 */
export const listSystemLogs = async (req: Request, res: Response) => {
  try {
    const validated = QuerySystemLogsInputSchema.parse(req.query);
    const result = await provider.findSystemLogs(validated);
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
      'Lấy danh sách system logs',
      'SystemLogs retrieved',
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
 * /api/system-logs/{id}:
 *   get:
 *     summary: Get system log by id
 *     tags:
 *       - SystemLogs
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: Object
 */
export const getSystemLog = async (req: Request, res: Response) => {
  const { id } = req.params;
  const item = await provider.getSystemLogById(id);
  if (!item)
    return sendNotFound(
      res,
      'Không tìm thấy system log',
      'SystemLog not found'
    );
  return sendSuccess(res, item);
};

/**
 * @openapi
 * /api/system-logs/{id}:
 *   put:
 *     summary: Update system log by id
 *     tags:
 *       - SystemLogs
 *     parameters:
 *       - in: path
 */
export const updateSystemLog = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const updated = await provider.updateSystemLogById(id, req.body);
    return sendSuccess(
      res,
      updated,
      'Cập nhật system log thành công',
      'SystemLog updated'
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
 * /api/system-logs/{id}:
 *   delete:
 *     summary: Soft delete system log by id
 *     tags:
 *       - SystemLogs
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 */
export const deleteSystemLog = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    await provider.softDeleteSystemLogById(id);
    return sendSuccess(
      res,
      { success: true },
      'Xóa system log thành công',
      'SystemLog deleted'
    );
  } catch (err: any) {
    return sendBadRequest(
      res,
      err.message || 'Lỗi',
      err.message || 'Bad request'
    );
  }
};
