import { Router } from "express";
import { GoogleGenAI } from "@google/genai";
import { prisma } from "../db.js";

const router = Router();

router.post("/recommend", async (req, res) => {
  const query = String(req.body?.query ?? "").trim().slice(0, 300);
  if (!query) return res.status(400).json({ error: "Tell me what you are looking for." });

  const products = await prisma.product.findMany();
  const catalogue = products.map(({ id, name, price, category, description }) => ({ id, name, price, category, description }));

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL,
      contents: `You are a shop assistant. Prices are in US dollars.
Catalogue: ${JSON.stringify(catalogue)}
Customer request: ${JSON.stringify(query)}
Reply with JSON only: {"ids": [up to 3 matching product ids], "reason": "one short sentence"}`,
      config: { responseMimeType: "application/json" },
    });

    const { ids = [], reason = "" } = JSON.parse(response.text);
    res.json({ reason, products: products.filter((p) => ids.includes(p.id)) });
  } catch (error) {
    console.error(error);
    res.status(502).json({ error: "The assistant is unavailable right now." });
  }
});

export default router;
