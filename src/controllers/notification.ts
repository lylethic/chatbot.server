import { Request, Response } from 'express';
import {
  notifyUser,
  findNotifications,
  markAsRead,
} from '../providers/notificationProvider';
import {
  sendCreated,
  sendBadRequest,
  sendSuccess,
  sendNotFound,
  sendForbidden,
  sendPaginated,
} from '../utils/response';
import {
  CreateNotificationInputSchema,
  QueryNotificationsInputSchema,
} from '../schemValidations/notification.schema';

/**
 * @openapi
 * /api/notifications:
 *   post:
 *     summary: Create a notification (emit real-time to a user)
 *     tags:
 *       - Notifications
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userId:
 *                 type: string
 *               type:
 *                 type: string
 *               data:
 *                 type: object
 *     responses:
 *       201:
 *         description: Created
 */
export const createNotification = async (req: Request, res: Response) => {
  try {
    const validated = CreateNotificationInputSchema.parse(req.body);
    const result = await notifyUser(
      validated.userId,
      validated.type,
      validated.data
    );
    return sendCreated(
      res,
      result,
      'Tạo notification thành công',
      'Notification created'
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
 * /api/notifications:
 *   get:
 *     summary: List notifications for a user
 *     tags:
 *       - Notifications
 *     parameters:
 *       - in: query
 *         name: userId
 *         required: true
 *       - in: query
 *         name: isRead
 *     responses:
 *       200:
 *         description: List
 */
export const listNotifications = async (req: Request, res: Response) => {
  try {
    const validated = QueryNotificationsInputSchema.parse(req.query);
    const { userId } = validated;
    const payload = (req as any).user;
    if (!userId)
      return sendBadRequest(res, 'userId is required', 'userId is required');
    if (payload?.id !== String(userId) && payload?.role !== 'admin')
      return sendForbidden(res, 'Không có quyền', 'Forbidden');
    const result = await findNotifications(String(userId), validated);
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
      'Lấy danh sách notification',
      'Notifications retrieved',
      200,
      nextCursor,
      prevCursor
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
 * /api/notifications/{id}/read:
 *   patch:
 *     summary: Mark a notification as read
 *     tags:
 *       - Notifications
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: Updated
 */
export const readNotification = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const updated = await markAsRead(id);
    // check ownership
    const payload = (req as any).user;
    if (payload?.id !== updated.userId && payload?.role !== 'admin')
      return sendForbidden(res, 'Không có quyền', 'Forbidden');
    return sendSuccess(res, updated, 'Đánh dấu đã đọc', 'Marked as read');
  } catch (err: any) {
    return sendNotFound(
      res,
      'Không tìm thấy notification',
      'Notification not found'
    );
  }
};
