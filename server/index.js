import "dotenv/config";
import { app } from "./app.js";

for (const key of ["DATABASE_URL", "JWT_SECRET"]) {
  if (!process.env[key]) throw new Error(`Missing ${key} in .env`);
}

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`API running on http://localhost:${port}`));
