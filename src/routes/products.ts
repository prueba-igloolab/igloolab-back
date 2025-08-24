import { Router } from "express";
import { AppDataSource } from "../data-source";
import { Product } from "../entity/Product";
import { productCreateSchema } from "../validators/productValidator";

const router = Router();

const repo = () => AppDataSource.getRepository(Product);

const toDto = (p: Product) => ({
  id: p.id,
  name: p.name,
  description: p.description,
  price: Number(p.price),
});

router.get("/", async (_req, res) => {
  const items = await repo().find({ order: { id: "DESC" } });

  res.json(items.map(toDto));
});

router.post("/", async (req, res) => {
  const parse = productCreateSchema.safeParse(req.body);

  if (!parse.success) {
    return res.status(400).json({
      message: "Validación fallida",
      errors: parse.error.flatten(),
    });
  }

  const { name, description, price } = parse.data;

  const product = repo().create({
    name,
    description,
    price: (Math.round(price * 100) / 100).toFixed(2),
  });

  const saved = await repo().save(product);

  res.status(201).json(toDto(saved));
});

router.delete("/:id", async (req, res) => {
  const idNum = Number(req.params.id);
  if (!Number.isFinite(idNum) || idNum <= 0) {
    return res.status(400).json({ message: "ID inválido" });
  }

  const existing = await repo().findOne({ where: { id: idNum } });
  if (!existing) {
    return res.status(404).json({ message: "Producto no encontrado" });
  }

  await repo().remove(existing);

  res.status(204).send();
});

export default router;
