import prisma from '../config/prisma';
import { generateId } from '../utils/generateId';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import getJwtSecret from '../utils/jwt';

export async function registerUser(data: any) {
  const { email, username, password, fullName } = data;
  const hashed = await bcrypt.hash(password, 10);
  const id = generateId();
  const roleName = 'user';
  let role = await prisma.role.findUnique({
    where: { name: roleName },
  });
  if (!role) {
    role = await prisma.role.create({
      data: { id: generateId(), name: roleName },
    });
  }
  const user = await prisma.user.create({
    data: {
      id,
      email,
      username,
      passwordHash: hashed,
      fullName,
      roleId: role.id,
    },
    include: { role: true },
  });
  return user;
}

export async function loginUser({
  identifier,
  password,
}: {
  identifier: string;
  password: string;
}) {
  // identifier can be email or username
  const user = await (prisma as any).user.findFirst({
    where: { OR: [{ email: identifier }, { username: identifier }] },
    include: { role: true },
  });
  if (!user) throw new Error('User not found');
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) throw new Error('Invalid credentials');
  const secret = getJwtSecret();
  const token = jwt.sign(
    {
      id: user.id,
      email: user.email,
      role: user.role?.name || 'user',
    },
    secret,
    { expiresIn: '7d' }
  );
  // update last login
  await prisma.user.update({
    where: { id: user.id },
    data: { lastLoginAt: new Date() },
  });
  return { user, token };
}
