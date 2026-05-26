import { PrismaClient } from '@prisma/client';

export const prisma = new PrismaClient({
    log: ['query', 'error'], // Isso força o Prisma a ler opções válidas e ajuda a debugar
});

process.on('beforeExit', async () => {
    await prisma.$disconnect();
});