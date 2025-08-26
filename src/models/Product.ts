import prisma from '../lib/database';

export const createProject = async (name: string, ownerId: number) => {
  return await prisma.project.create({
    data: {
      name,
      owner: { connect: { id: ownerId } }
    }
  });
};

export const getProjectById = async (id: number) => {
  return await prisma.project.findUnique({
    where: { id }
  });
};
