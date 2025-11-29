import { Request, Response } from 'express';
import * as provider from '../providers/automationExecutionProvider';
import {
  sendSuccess,
  sendCreated,
  sendNotFound,
  sendBadRequest,
  sendPaginated,
} from '../utils/response';
import {
  CreateAutomationExecutionInputSchema,
  UpdateAutomationExecutionInputSchema,
  QueryAutomationExecutionsInputSchema,
} from '../schemValidations/automationExecution.schema';

/**
 * @openapi
 * /api/automation-executions:
 *   post:
 *     summary: Create automation execution
 *     tags:
 *       - AutomationExecutions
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
export const createAutomationExecution = async (
  req: Request,
  res: Response
) => {
  try {
    const validated = CreateAutomationExecutionInputSchema.parse(req.body);
    const item = await provider.createAutomationExecution(validated);
    return sendCreated(
      res,
      item,
      'Tạo automation execution thành công',
      'AutomationExecution created'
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
 * /api/automation-executions:
 *   get:
 *     summary: List automation executions
 *     tags:
 *       - AutomationExecutions
 *     parameters:
 *       - in: query
 *         name: automationId
 *       - in: query
 */
export const listAutomationExecutions = async (req: Request, res: Response) => {
  try {
    const validated = QueryAutomationExecutionsInputSchema.parse(req.query);
    const result = await provider.findAutomationExecutions(validated);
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
      'Lấy danh sách automation execution',
      'AutomationExecutions retrieved',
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
 * /api/automation-executions/{id}:
 *   get:
 *     summary: Get automation execution by id
 *     tags:
 *       - AutomationExecutions
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: Object
 */
export const getAutomationExecution = async (req: Request, res: Response) => {
  const { id } = req.params;
  const item = await provider.getAutomationExecutionById(id);
  if (!item)
    return sendNotFound(
      res,
      'Không tìm thấy automation execution',
      'AutomationExecution not found'
    );
  return sendSuccess(res, item);
};

/**
 * @openapi
 * /api/automation-executions/{id}:
 *   put:
 *     summary: Update automation execution by id
 *     tags:
 *       - AutomationExecutions
 *     parameters:
 *       - in: path
 */
export const updateAutomationExecution = async (
  req: Request,
  res: Response
) => {
  const { id } = req.params;
  try {
    const validated = UpdateAutomationExecutionInputSchema.parse(req.body);
    const updated = await provider.updateAutomationExecutionById(id, validated);
    return sendSuccess(
      res,
      updated,
      'Cập nhật automation execution thành công',
      'AutomationExecution updated'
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
 * /api/automation-executions/{id}:
 *   delete:
 *     summary: Soft-delete automation execution by id
 *     tags:
 *       - AutomationExecutions
 *     parameters:
 *       - in: path
 *         name: id
 */
export const deleteAutomationExecution = async (
  req: Request,
  res: Response
) => {
  const { id } = req.params;
  try {
    await provider.softDeleteAutomationExecutionById(id);
    return sendSuccess(
      res,
      { success: true },
      'Xóa automation execution thành công',
      'AutomationExecution deleted'
    );
  } catch (err: any) {
    return sendBadRequest(
      res,
      err.message || 'Lỗi',
      err.message || 'Bad request'
    );
  }
};
