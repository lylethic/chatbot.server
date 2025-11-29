import {
  CreateRoleInputSchema,
  CreateRoleInputType,
  UpdateRoleInputSchema,
  QueryRolesInputSchema,
} from '../schemValidations/role.schema';
import { Request, Response } from 'express';
import * as provider from '../providers/roleProvider';
import {
  sendBadRequest,
  sendCreated,
  sendSuccess,
  sendPaginated,
  sendServerError,
} from '../utils/response';
// Legacy alias kept for ease of use in other modules
import { RoleListQuerySchema } from '../schemValidations/role.schema';

/**
 * @openapi
 * /api/roles:
 *   post:
 *     summary: Create a role
 *     tags:
 *       - Roles
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *                isActive:
 *                 type: boolean
 *     responses:
 *       201:
 *         description: Role created
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                     name:
 *                       type: string
 *                     description:
 *                       type: string
 *                 message:
 *                   type: string
 * @param req
 * @param res
 * @returns
 */
/**
 * @openapi
 * /api/roles:
 *   post:
 *     summary: Create a role
 *     tags:
 *       - Roles
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name]
 *             properties:
 *               name:
 *                 type: string
 *                 description: Role name
 *               description:
 *                 type: string
 *                 description: Description
 *               isActive:
 *                 type: boolean
 *                 description: Whether the role is active
 *     responses:
 *       201:
 *         description: Role created
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 httpStatus:
 *                   type: integer
 *                 message:
 *                   type: string
 *                 message_en:
 *                   type: string
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                     name:
 *                       type: string
 *                     description:
 *                       type: string
 */
export const createRoleAsync = async (req: Request, res: Response) => {
  try {
    const validated = CreateRoleInputSchema.parse(req.body);
    const checking = await provider.checkExistingRoleName(validated.name);
    if (checking) {
      return sendBadRequest(
        res,
        'Tên vai trò đã tồn tại',
        'Role name already exists'
      );
    }
    const result = await provider.createRole(validated as CreateRoleInputType);
    return sendCreated(res, result, 'Tạo vai trò thành công', 'Role created');
  } catch (err: any) {
    return sendServerError(
      res,
      err?.message || 'Lỗi',
      err?.message || 'Internal server error'
    );
  }
};

/**
 * @openapi
 * /api/roles:
 *   get:
 *     summary: List roles
 *     tags:
 *       - Roles
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: pageSize
 *         schema:
 *           type: integer
 *       - in: query
 *         name: after
 *         schema:
 *           type: string
 *         description: Cursor (id) to fetch items after this id (use with UUIDv7 for keyset pagination)
 *       - in: query
 *         name: before
 *         schema:
 *           type: string
 *         description: Cursor (id) to fetch items before this id (backward keyset pagination)
 *     responses:
 *       200:
 *         description: List of roles
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                 total:
 *                   type: integer
 * @param req
 * @param res
 * @returns
 */
/**
 * @openapi
 * /api/roles:
 *   get:
 *     summary: List roles
 *     tags:
 *       - Roles
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: pageSize
 *         schema:
 *           type: integer
 *       - in: query
 *         name: name
 *         schema:
 *           type: string
 *       - in: query
 *         name: orderBy
 *         schema:
 *           type: string
 *       - in: query
 *         name: isActive
 *         schema:
 *           type: boolean
 *     responses:
 *       200:
 *         description: List of roles
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 httpStatus:
 *                   type: integer
 *                 message:
 *                   type: string
 *                 message_en:
 *                   type: string
 *                 data:
 *                   type: object
 *                   properties:
 *                     collection:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           id:
 *                             type: string
 *                           name:
 *                             type: string
 *                           description:
 *                             type: string
 *                     total:
 *                       type: integer
 *                     page:
 *                       type: integer
 *                     pageSize:
 *                       type: integer
 */
export const getRolesAsync = async (req: Request, res: Response) => {
  try {
    const validated = QueryRolesInputSchema.parse(req.query);
    const result = await provider.getRoles(validated);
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
      'Lấy danh sách vai trò thành công',
      'Roles fetched',
      200,
      nextCursor,
      prevCursor
    );
  } catch (err: any) {
    return sendServerError(
      res,
      err?.message || 'Lỗi',
      err?.message || 'Internal server error'
    );
  }
};

/**
 * @openapi
 * /api/roles/{id}:
 *   put:
 *     summary: Update role by id
 *     tags:
 *       - Roles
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
      'Lấy danh sách vai trò thành công',
      'Roles fetched',
      200,
      nextCursor,
      prevCursor
    );
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Updated role
 */
export const updateRoleAsync = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const validated = UpdateRoleInputSchema.parse(req.body);
    const result = await provider.updateRole(id, validated);
    return sendSuccess(
      res,
      result,
      'Cập nhật vai trò thành công',
      'Role updated'
    );
  } catch (err: any) {
    return sendServerError(
      res,
      err?.message || 'Lỗi',
      err?.message || 'Internal server error'
    );
  }
};

/**
 * @openapi
 * /api/roles/{id}:
 *   get:
 *     summary: Get a role by id
 *     tags:
 *       - Roles
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Role object
 */
export const getRoleByIdAsync = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await provider.getRoleByID(id);
    if (!result)
      return sendBadRequest(res, 'Không tìm thấy vai trò', 'Role not found');
    return sendSuccess(res, result, 'Lấy vai trò thành công', 'Role fetched');
  } catch (err: any) {
    return sendServerError(
      res,
      err?.message || 'Lỗi',
      err?.message || 'Internal server error'
    );
  }
};

/**
 * @openapi
 * /api/roles/{id}:
 *   delete:
 *     summary: Delete a role by id
 *     tags:
 *       - Roles
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Role deleted
 */
export const deleteRoleAsync = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await provider.deleteRole(id);
    return sendSuccess(res, null, 'Xóa vai trò thành công', 'Role deleted');
  } catch (err: any) {
    return sendServerError(
      res,
      err?.message || 'Lỗi',
      err?.message || 'Internal server error'
    );
  }
};
