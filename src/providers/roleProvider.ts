import {
  CreateRoleInputSchema,
  CreateRoleInputType,
  UpdateRoleInputType,
} from './../schemValidations/role.schema';
import prisma from '../config/prisma';
import { generateId } from '../utils/generateId';
import { buildFindManyArgs, buildIdKeysetPagination } from './filter';

export async function getRoleByName(name: string) {
  name = name.trim().toLocaleLowerCase();
  return prisma.role.findUnique({ where: { name } });
}

export async function getRoleByID(id: string) {
  return prisma.role.findUnique({ where: { id } });
}

export async function getRoles(query: any) {
  const args = buildFindManyArgs(query, [
    'name',
    'description',
    'isActive',
    'createdAt',
  ]);
  const whereBase = { ...(args.where || {}) } as any;
  // Support cursor-based keyset pagination when `after`/`before` or `cursor` set
  const idPagination = buildIdKeysetPagination(query, 'id', 'asc');
  if (query.after || query.before || query.cursor) {
    const where = { ...whereBase, ...(idPagination.where || {}) } as any;
    const [collection, total] = await Promise.all([
      prisma.role.findMany({
        where,
        take: idPagination.take,
        orderBy: idPagination.orderBy as any,
      }),
      // Total should be computed for the filtered set without keyset cursor constraints
      prisma.role.count({ where: whereBase }),
    ]);
    return collection;
  }

  const where = { ...(whereBase || {}) } as any;
  const collection = await prisma.role.findMany({
    where,
    take: args.take,
    orderBy: args.orderBy as any,
  });
  return collection;
}

export async function createRole(req: CreateRoleInputType) {
  return prisma.role.create({
    data: { id: generateId(), name: req.name, description: req.description },
  });
}

export async function updateRole(id: string, req: UpdateRoleInputType) {
  // Build data object only with provided fields
  const data: any = {};
  if (req.name !== undefined) data.name = req.name;
  if (req.description !== undefined) data.description = req.description;
  if (req.isActive !== undefined) data.isActive = req.isActive;
  return prisma.role.update({ where: { id }, data });
}
export const deleteRole = async (id: string) => {
  return await prisma.role.delete({
    where: {
      id: id,
    },
  });
};

/**
 * Check existing role name
 * @param name
 * @returns
 */
export async function checkExistingRoleName(name: string) {
  return prisma.role.findFirst({ where: { name } });
}
