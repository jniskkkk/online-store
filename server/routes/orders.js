import { Router } from "express";
import { prisma } from "../db.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
router.use(requireAuth);

// Body: { items: [{ id, quantity }], phone, city, address }
router.post("/", async (req, res) => {
  const { items, phone, city, address } = req.body ?? {};
  const validItems =
    Array.isArray(items) &&
    items.length > 0 &&
    items.every((i) => Number.isInteger(i?.id) && Number.isInteger(i?.quantity) && i.quantity > 0 && i.quantity <= 99);

  if (!validItems || !phone || !city || !address) {
    return res.status(400).json({ error: "Cart items and a delivery address are required." });
  }

  // Prices come from the database, never from the browser.
  const products = await prisma.product.findMany({ where: { id: { in: items.map((i) => i.id) } } });
  const byId = new Map(products.map((p) => [p.id, p]));
  if (!items.every((i) => byId.has(i.id))) {
    return res.status(400).json({ error: "A product in your cart no longer exists." });
  }

  const lines = items.map((i) => ({ productId: i.id, quantity: i.quantity, price: byId.get(i.id).price }));
  const total = lines.reduce((sum, l) => sum + l.price * l.quantity, 0);

  const order = await prisma.order.create({
    data: { userId: req.userId, total, phone, city, address, items: { create: lines } },
    include: { items: true },
  });
  res.status(201).json(order);
});

router.get("/", async (req, res) => {
  const orders = await prisma.order.findMany({
    where: { userId: req.userId },
    include: { items: { include: { product: true } } },
    orderBy: { createdAt: "desc" },
  });
  res.json(orders);
});

export default router;
