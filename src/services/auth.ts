import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User } from '../types/auth';
import { JWT_SECRET } from '../config/security';
import { getUserByEmail } from '../database';

export const login = async (email: string, password: string): Promise<string> => {
  const user = await getUserByEmail(email);
  if (!user) throw new Error('User not found');
  const passwordMatch = await bcrypt.compare(password, user.password);
  if (!passwordMatch) throw new Error('Invalid credentials');
  return jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '1h' });
};