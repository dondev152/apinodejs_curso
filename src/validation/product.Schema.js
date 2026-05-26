import { z } from 'zod';

export const productSchema = z.object({
    name: z
    .string()
    .trim()
    .min(3, 'O nome deve ter pelo menos 3 caracteres')
    .max(80, 'O nome deve ter no máximo 80 caracteres'),
    price_cents: z
    .number()
    .int("O Preço deve ser em inteiro")
    .min(100, "O Preço deve ser no minimo 100")
    .max(1_000_000, "O Preço deve ser no máximo 1.000.000"),
    published: z.boolean().default(false),
})
