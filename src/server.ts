import express from 'express';
import cors from 'cors';
import { AppDataSource } from './data-source';
import productsRouter from './routes/products';
import { env } from './env';

const app = express();
app.use(express.json());

app.use(cors({
  origin: env.corsOrigin,
  credentials: false
}));

app.get('/health', (_req, res) => res.json({ ok: true }));

// Prefijo /api para alinear con el front existente
app.use('/api/products', productsRouter);

AppDataSource.initialize()
  .then(() => {
    app.listen(env.port, () => {
      console.log(`API igloolab lista en http://localhost:${env.port}`);
    });
  })
  .catch((err) => {
    console.error('Error inicializando DataSource:', err);
    process.exit(1);
  });
