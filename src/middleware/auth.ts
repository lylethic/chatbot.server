import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import getJwtSecret from '../utils/jwt';

export interface JwtPayload {
  id: string;
  email?: string;
  role?: string;
}

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  try {
    const authHeader =
      req.headers['authorization'] || req.headers['Authorization'];
    if (!authHeader) return res.status(401).json({ error: 'Unauthorized' });
    const header = String(authHeader);
    const token = header.startsWith('Bearer ') ? header.split(' ')[1] : header;
    const secret = getJwtSecret();
    const payload = jwt.verify(token, secret) as JwtPayload;
    (req as any).user = payload;
    next();
  } catch (err: any) {
    return res.status(401).json({ error: 'Invalid token' });
  }
}

export function requireRole(role: string) {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = (req as any).user as JwtPayload;
    if (!user) return res.status(401).json({ error: 'Unauthorized' });
    if (user.role !== role) return res.status(403).json({ error: 'Forbidden' });
    next();
  };
}

export default requireAuth;
