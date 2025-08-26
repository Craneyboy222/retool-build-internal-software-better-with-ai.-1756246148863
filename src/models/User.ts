import prisma from '../lib/database';

export const createUser = async (email: string, password: string, roleId: number) => {
  return await prisma.user.create({
    data: {
      email,
      password,
      role: { connect: { id: roleId } }
    }
  });
};

export const getUserById = async (id: number) => {
  return await prisma.user.findUnique({
    where: { id }
  });
};
