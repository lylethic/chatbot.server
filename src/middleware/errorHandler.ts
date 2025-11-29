import { Request, Response, NextFunction } from 'express';
import { sendServerError } from '../utils/response';

export function errorHandler(
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  console.error(err);
  return sendServerError(res, err.message || 'Internal server error');
}
