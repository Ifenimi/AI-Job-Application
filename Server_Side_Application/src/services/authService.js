// ...existing code...
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import prisma from '../db/prismaClient.js';
import { jwtSecret } from '../config/index.js';

async function register({ email, password, name }) {
  const hashed = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: { email, password: hashed, name }
  });
  return user;
}

async function login({ email, password }) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw new Error('Invalid credentials');
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) throw new Error('Invalid credentials');
  const token = jwt.sign({ userId: user.id, email: user.email }, jwtSecret, { expiresIn: '7d' });
  return { token, user };
}

export default { register, login };
// ...existing code...