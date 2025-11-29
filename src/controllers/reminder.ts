import { Request, Response } from 'express';
import * as provider from '../providers/reminderProvider';
import {
  sendSuccess,
  sendCreated,
  sendNotFound,
  sendBadRequest,
  sendForbidden,
  sendPaginated,
} from '../utils/response';
import {
  CreateReminderInputSchema,
  UpdateReminderInputSchema,
  QueryRemindersInputSchema,
} from '../schemValidations/reminder.schema';

/**
 * @openapi
 * /api/reminders:
 *   post:
 *     summary: Create a reminder
 *     tags:
 *       - Reminders
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userId:
 *                 type: string
 *               title:
 *                 type: string
 *               reminderTime:
 *                 type: string
 *     responses:
 *       201:
 *         description: Reminder created
 */
export const createReminder = async (req: Request, res: Response) => {
  try {
    // If userId is missing, use authenticated user
    const payload = (req as any).user;
    const body = { ...req.body };
    if (!body.userId && payload?.id) body.userId = payload.id;
    const validated = CreateReminderInputSchema.parse(body);
    const reminder = await provider.createReminder(validated);
    return sendCreated(
      res,
      reminder,
      'Tạo lời nhắc thành công',
      'Reminder created'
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
 * /api/reminders:
 *   get:
 *     summary: List reminders
 *     tags:
 *       - Reminders
 *     parameters:
 *       - in: query
 *         name: userId
 *         schema:
 *           type: string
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
 *     responses:
 *       200:
 *         description: List of reminders
 */
export const listReminders = async (req: Request, res: Response) => {
  try {
    const validated = QueryRemindersInputSchema.parse(req.query);
    const result = await provider.findReminders(validated);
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
      'Lấy danh sách lời nhắc',
      'Reminders retrieved',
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
 * /api/reminders/{id}:
 *   get:
 *     summary: Get reminder by id
 *     tags:
 *       - Reminders
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Reminder object
 */
export const getReminder = async (req: Request, res: Response) => {
  const { id } = req.params;
  const r = await provider.getReminderById(id);
  if (!r)
    return sendNotFound(res, 'Không tìm thấy lời nhắc', 'Reminder not found');
  return sendSuccess(res, r);
};

/**
 * @openapi
 * /api/reminders/{id}:
 *   put:
 *     summary: Update reminder by id
 *     tags:
 *       - Reminders
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 */
export const updateReminder = async (req: Request, res: Response) => {
  const { id } = req.params;
  const payload = (req as any).user;
  try {
    const r = await provider.getReminderById(id);
    if (!r)
      return sendNotFound(res, 'Không tìm thấy lời nhắc', 'Reminder not found');
    if (payload?.id !== r.userId && payload?.role !== 'admin')
      return sendForbidden(res, 'Không có quyền', 'Forbidden');
    const validated = UpdateReminderInputSchema.parse(req.body);
    const updated = await provider.updateReminderById(id, validated);
    return sendSuccess(
      res,
      updated,
      'Cập nhật lời nhắc thành công',
      'Reminder updated'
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
 * /api/reminders/{id}:
 *   delete:
 *     summary: Soft delete reminder by id
 *     tags:
 *       - Reminders
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 */
export const deleteReminder = async (req: Request, res: Response) => {
  const { id } = req.params;
  const payload = (req as any).user;
  try {
    const r = await provider.getReminderById(id);
    if (!r)
      return sendNotFound(res, 'Không tìm thấy lời nhắc', 'Reminder not found');
    if (payload?.id !== r.userId && payload?.role !== 'admin')
      return sendForbidden(res, 'Không có quyền', 'Forbidden');
    await provider.softDeleteReminderById(id);
    return sendSuccess(
      res,
      { success: true },
      'Xóa lời nhắc thành công',
      'Reminder deleted'
    );
  } catch (err: any) {
    return sendBadRequest(
      res,
      err.message || 'Lỗi',
      err.message || 'Bad request'
    );
  }
};
