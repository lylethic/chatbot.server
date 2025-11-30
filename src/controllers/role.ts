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

export const getRolesAsync = async (req: Request, res: Response) => {
  try {
    const validated = QueryRolesInputSchema.parse(req.query);
    const result = await provider.getRoles(validated);
    console.log(result);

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
