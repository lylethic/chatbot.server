import { Request, Response } from 'express';
import * as provider from '../providers/eventProvider';
import {
  sendSuccess,
  sendCreated,
  sendNotFound,
  sendBadRequest,
  sendPaginated,
} from '../utils/response';
import {
  CreateEventInputSchema,
  UpdateEventInputSchema,
  QueryEventsInputSchema,
} from '../schemValidations/event.schema';

/**
 * @openapi
 * /api/events:
 *   post:
 *     summary: Create an event
 *     tags:
 *       - Events
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       201:
 *         description: Event created
 */
export const createEvent = async (req: Request, res: Response) => {
  try {
    const validated = CreateEventInputSchema.parse(req.body);
    const ev = await provider.createEvent(validated);
    return sendCreated(res, ev, 'Tạo sự kiện thành công', 'Event created');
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
 * /api/events:
 *   get:
 *     summary: List events
 *     tags:
 *       - Events
 *     parameters:
 *       - in: query
 *         name: userId
 *         schema:
 *           type: string
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *       - in: query
 *         name: endDate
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
 *     responses:
 *       200:
 *         description: List of events
 */

export const listEvents = async (req: Request, res: Response) => {
  try {
    const validated = QueryEventsInputSchema.parse(req.query);
    const result = await provider.findEvents(validated);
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
      'Lấy danh sách sự kiện',
      'Events retrieved',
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
 * /api/events/{id}:
 *   get:
 *     summary: Get an event by ID
 *     tags:
 *       - Events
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
      'Lấy danh sách sự kiện',
      'Events retrieved',
      200,
      nextCursor,
      prevCursor
    );
/**
 * @openapi
 * /api/events/{id}:
 *   put:
 *     summary: Update an event by ID
 *     tags:
 *       - Events
 *     parameters:
 *       - name: id
 *         in: path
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
 *         description: Updated event
 */
export const updateEvent = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const validated = UpdateEventInputSchema.parse(req.body);
    const updated = await provider.updateEventById(id, validated);
    return sendSuccess(
      res,
      updated,
      'Cập nhật sự kiện thành công',
      'Event updated'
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
 * /api/events/{id}:
 *   delete:
 *     summary: Soft-delete an event
 *     tags:
 *       - Events
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Deleted
 */
export const deleteEvent = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    await provider.softDeleteEventById(id);
    return sendSuccess(
      res,
      { success: true },
      'Xóa sự kiện thành công',
      'Event deleted'
    );
  } catch (err: any) {
    return sendBadRequest(
      res,
      err.message || 'Lỗi',
      err.message || 'Bad request'
    );
  }
};
