import { Prisma } from '@prisma/client';

export type ListQuery = {
  take?: number;
  orderBy?: Record<string, 'asc' | 'desc'>;
  where?: Prisma.Enumerable<Prisma.InputJsonValue>;
};

export function buildWhereFromQuery(query: any, allowedFields: string[] = []) {
  const where: any = {};

  if (query.userId && allowedFields.includes('userId'))
    where.userId = String(query.userId);
  if (query.isDeleted !== undefined && allowedFields.includes('isDeleted'))
    where.isDeleted = query.isDeleted === 'true' || query.isDeleted === true;
  if (query.isActive !== undefined && allowedFields.includes('isActive'))
    where.isActive = query.isActive === 'true' || query.isActive === true;
  if (query.startDate && allowedFields.includes('createdAt'))
    where.createdAt = { gte: new Date(String(query.startDate)) };
  if (query.endDate && allowedFields.includes('createdAt'))
    where.createdAt = {
      ...(where.createdAt || {}),
      lte: new Date(String(query.endDate)),
    };
  if (query.q) {
    // generic fulltext/contains search
    const q = String(query.q);
    // For simple `q` search: create OR on common string/text fields
    where.OR = allowedFields
      .filter(
        (f) =>
          f !== 'userId' &&
          f !== 'createdAt' &&
          f !== 'isDeleted' &&
          f !== 'isActive'
      )
      .map((f) => ({ [f]: { contains: q, mode: 'insensitive' } }));
  }
  return where;
}

export function buildFindManyArgs(query: any, allowedFields: string[] = []) {
  const take = query.limit ? Number(query.limit) : 20;
  const orderBy: any = {};
  if (query.orderBy) {
    const [field, dir] = String(query.orderBy).split(':');
    if (allowedFields.includes(field))
      orderBy[field] = dir === 'desc' ? 'desc' : 'asc';
  }
  const where = buildWhereFromQuery(query, allowedFields);
  return { where, take, orderBy };
}

/**
 * Build keyset pagination using `id` (for uuidv7), returning where, take and orderBy
 * Accepts `after` (cursor for forward) and `before` (cursor for backward). The `order` is derived from `query.order` or `asc` default.
 * Usage: merge the returned `where` with other where clauses and pass `orderBy` and `take` to Prisma.
 */
export function buildIdKeysetPagination(
  query: any,
  idField = 'id',
  defaultOrder: 'asc' | 'desc' = 'asc'
) {
  const take = query.limit ? Number(query.limit) : 20;
  const order = (query.order ||
    (query.orderBy && String(query.orderBy).split(':')[1]) ||
    defaultOrder) as 'asc' | 'desc';
  const after = query.after || query.cursor;
  const before = query.before;
  const where: any = {};
  // When 'after' is present we fetch items greater than cursor for asc, less than for desc
  if (after) {
    where[idField] = order === 'asc' ? { gt: after } : { lt: after };
  }
  // When 'before' is present we fetch items less than cursor for asc (or > for desc)
  if (before) {
    where[idField] = order === 'asc' ? { lt: before } : { gt: before };
  }
  const orderBy = { [idField]: order };
  return { where, take, orderBy };
}
