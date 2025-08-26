import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
(async () => {
  try {
    await prisma.item.create({ data: { title: "Getting started with Retool | Build internal software better, with AI.", description: "Your first record in the system." } });
  } finally {
    await prisma.$disconnect();
  }
})();
