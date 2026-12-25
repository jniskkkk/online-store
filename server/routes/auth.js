import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { prisma } from "../db.js";

const router = Router();

function session(user) {
  const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: "7d" });
  return { token, user: { id: user.id, name: user.name, email: user.email } };
}

router.post("/register", async (req, res) => {
  const { name, email, password } = req.body ?? {};
  if (!name || !email || typeof password !== "string" || password.length < 8) {
    return res.status(400).json({ error: "Name, email and a password of 8+ characters are required." });
  }

  const cleanEmail = String(email).trim().toLowerCase();
  if (await prisma.user.findUnique({ where: { email: cleanEmail } })) {
    return res.status(409).json({ error: "That email is already registered." });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({ data: { name, email: cleanEmail, passwordHash } });
  res.status(201).json(session(user));
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body ?? {};
  const user = await prisma.user.findUnique({
    where: { email: String(email ?? "").trim().toLowerCase() },
  });
  if (!user || !(await bcrypt.compare(String(password ?? ""), user.passwordHash))) {
    return res.status(401).json({ error: "Wrong email or password." });
  }
  res.json(session(user));
});

export default router;
