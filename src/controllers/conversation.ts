import { Request, Response } from 'express';
import * as provider from '../providers/conversationProvider';
import {
  sendSuccess,
  sendCreated,
  sendNotFound,
  sendBadRequest,
  sendPaginated,
} from '../utils/response';
import {
  CreateConversationInputSchema,
  UpdateConversationInputSchema,
  QueryConversationsInputSchema,
} from '../schemValidations/conversation.schema';

/**
 * @openapi
 * /api/conversations:
 *   post:
 *     summary: Create conversation
 *     tags:
 *       - Conversations
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       201:
 *         description: Conversation created
 */
export const createConversation = async (req: Request, res: Response) => {
  try {
    const validated = CreateConversationInputSchema.parse(req.body);
    const conv = await provider.createConversation(validated);
    return sendCreated(
      res,
      conv,
      'Tạo cuộc trò chuyện thành công',
      'Conversation created'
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
 * /api/conversations:
 *   get:
 *     summary: List conversations
 *     tags:
 *       - Conversations
 *     parameters:
 *       - in: query
 *         name: userId
 *         schema:
 *           type: string
 *       - in: query
 *         name: sessionId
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
 *         description: List of conversations
 */

export const listConversations = async (req: Request, res: Response) => {
  try {
    const validated = QueryConversationsInputSchema.parse(req.query);
    const result = await provider.findConversations(validated);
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
      'Lấy danh sách cuộc trò chuyện',
      'Conversations retrieved',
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
 * /api/conversations/{id}:
 *   get:
 *     summary: Get conversation by id
 *     tags:
 *       - Conversations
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
      'Lấy danh sách cuộc trò chuyện',
      'Conversations retrieved',
      200,
      nextCursor,
      prevCursor
    );
      'Không tìm thấy cuộc trò chuyện',
      'Conversation not found'
    );
  return sendSuccess(res, c);
};

/**
 * @openapi
 * /api/conversations/{id}:
 *   put:
 *     summary: Update conversation by id
 *     tags:
 *       - Conversations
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
 *         description: Updated conversation
 */
export const updateConversation = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const validated = UpdateConversationInputSchema.parse(req.body);
    const updated = await provider.updateConversationById(id, validated);
    return sendSuccess(
      res,
      updated,
      'Cập nhật cuộc trò chuyện thành công',
      'Conversation updated'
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
 * /api/conversations/{id}:
 *   delete:
 *     summary: Soft-delete conversation by id
 *     tags:
 *       - Conversations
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
export const deleteConversation = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    await provider.softDeleteConversationById(id);
    return sendSuccess(
      res,
      { success: true },
      'Xóa cuộc trò chuyện thành công',
      'Conversation deleted'
    );
  } catch (err: any) {
    return sendBadRequest(res, err.message || 'Lỗi');
  }
};
