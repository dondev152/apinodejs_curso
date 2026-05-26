import { Router } from 'express';
import { prisma } from '../db/prisma.js';
import { productSchema } from '../validation/product.Schema.js'; // Mantive o seu nome de schema que já está funcionando

const router = Router();

router.post('/', async (req, res) => {
    try {
        const parsed = productSchema.safeParse(req.body);

        if (!parsed.success) {
            return res
                .status(400)
                .json({ error: "validation_error", details: parsed.error.issues });
        }

        // Criando no banco de dados (corrigido o ':' e o nome da variável para 'created')
        const created = await prisma.product.create({ data: parsed.data });

        // Retornando os dados que vieram do banco
        res.status(201).json(created);

    } catch (error) {
        res.status(500).json({ error: "server_error", details: error.message });
    }
});

router.get('/', async (req, res) => {

    const products = await prisma.product.findMany({
        orderBy: { id: "desc" },
    });

    res.json(products);
});

export default router;




