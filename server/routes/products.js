import { Router } from "express";
import { prisma } from "../db.js";

const router = Router();

router.get("/", async (req, res) => {
  res.json(await prisma.product.findMany({ orderBy: { id: "asc" } }));
});

export default router;
