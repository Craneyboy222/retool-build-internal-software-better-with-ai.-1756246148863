/* User seed data */

import { PrismaClient } from '@prisma/client';

const users = [
  {
    username: 'admin',
    email: 'admin@example.com',
    password_hash: 'hashed_password',
  },
  {
    username: 'user1',
    email: 'user1@example.com',
    password_hash: 'hashed_password',
  },
];

export default async function seedUsers(prisma: PrismaClient) {
  for (const user of users) {
    await prisma.users.create({ data: user });
  }
}