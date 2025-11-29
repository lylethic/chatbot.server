import { Request, Response } from 'express';
import * as provider from '../providers/knowledgeProvider';
import {
  sendSuccess,
  sendCreated,
  sendNotFound,
  sendBadRequest,
  sendPaginated,
} from '../utils/response';
import {
  CreateKnowledgeInputSchema,
  UpdateKnowledgeInputSchema,
  QueryKnowledgeInputSchema,
} from '../schemValidations/knowledge.schema';

/**
 * @openapi
 * /api/knowledge:
 *   post:
 *     summary: Create knowledge document
 *     tags:
 *       - Knowledge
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
export const createDoc = async (req: Request, res: Response) => {
  try {
    const validated = CreateKnowledgeInputSchema.parse(req.body);
    const doc = await provider.createKnowledge(validated);
    return sendCreated(
      res,
      doc,
      'Tạo tài liệu knowledge thành công',
      'Knowledge created'
    );
  } catch (err: any) {
    return sendBadRequest(
      res,
      err.message || 'Lỗi',
      err.message || 'Bad request'
    );
  }
};

export const listDocs = async (req: Request, res: Response) => {
  try {
    const validated = QueryKnowledgeInputSchema.parse(req.query);
    const result = await provider.findKnowledge(validated);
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
      'Lấy danh sách knowledge',
      'Knowledge retrieved',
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
 * /api/knowledge/{id}:
 *   get:
 *     summary: Get knowledge document by id
 *     tags:
 *       - Knowledge
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
    return sendPaginated(
      res,
       result,
      result.total,
      'Lấy danh sách knowledge',
      'Knowledge retrieved',
      200,
      nextCursor,
      prevCursor
    );
 * /api/knowledge/{id}:
 *   put:
 *     summary: Update knowledge document by id
 *     tags:
 *       - Knowledge
 *     parameters:
 *       - in: path
 */
export const updateDoc = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const validated = UpdateKnowledgeInputSchema.parse(req.body);
    const updated = await provider.updateKnowledgeById(id, validated);
    return sendSuccess(
      res,
      updated,
      'Cập nhật knowledge thành công',
      'Knowledge updated'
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
 * /api/knowledge/{id}:
 *   delete:
 *     summary: Soft delete knowledge doc by id
 *     tags:
 *       - Knowledge
 *     parameters:
 *       - in: path
 *         name: id
 */
export const deleteDoc = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    await provider.softDeleteKnowledgeById(id);
    return sendSuccess(
      res,
      { success: true },
      'Xóa knowledge thành công',
      'Knowledge deleted'
    );
  } catch (err: any) {
    return sendBadRequest(
      res,
      err.message || 'Lỗi',
      err.message || 'Bad request'
    );
  }
};
