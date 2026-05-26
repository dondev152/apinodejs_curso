import * as dotenv from 'dotenv';
// Força o carregamento do .env
dotenv.config(); 

import { defineConfig } from '@prisma/config';

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    // Se o process.env falhar ou estiver vazio, ele usa o valor da direita (Fallback)
    url: process.env.DATABASE_URL || "file:./dev.db",
  },
});