import express from     'express';
import dotenc from 'dotenv';
import productsRouter from './routes/products.js';

dotenc.config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT;

app.get("/health", (req, res) => res.json({ ok:true }));

app.use("/products", productsRouter);

app.listen(PORT, () => {
    console.log(`API está rodando na porta laele ${PORT}`);
});