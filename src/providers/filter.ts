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

  // String fields: support exact match (field=value) or partial match (field__contains=value)
  // NOTE: MySQL doesn't support `mode: 'insensitive'`, but MySQL's LIKE is case-insensitive by default
  // for non-binary string columns with case-insensitive collation (utf8mb4_unicode_ci)
  const stringFields = allowedFields.filter(
    (f) =>
      f !== 'userId' &&
      f !== 'createdAt' &&
      f !== 'isDeleted' &&
      f !== 'isActive'
  );

  for (const field of stringFields) {
    // Partial match (contains): ?name=admin
    if (query[field] !== undefined) {
      where[field] = { contains: String(query[field]) };
    }
    // Explicit contains: ?name__contains=admin
    if (query[`${field}__contains`] !== undefined) {
      where[field] = { contains: String(query[`${field}__contains`]) };
    }
    // Exact match: ?name__exact=Admin
    if (query[`${field}__exact`] !== undefined) {
      where[field] = String(query[`${field}__exact`]);
    }
  }

  // Generic `q` search - only apply if no specific field filters are set
  if (query.q) {
    const q = String(query.q);
    const orConditions = stringFields.map((f) => ({
      [f]: { contains: q },
    }));
    if (orConditions.length > 0) {
      where.OR = orConditions;
    }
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
