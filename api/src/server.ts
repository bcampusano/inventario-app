import express from "express";
import cors from "cors";
import { authRouter, requireAuth } from "./auth.js";
import products from "./routes/products.js";
import branches from "./routes/branches.js";
import stock from "./routes/stock.js";

const app = express();
app.use(cors({ origin: "*" }));
app.use(express.json());

app.get("/health", (_req, res) => res.json({ ok: true }));

app.use("/auth", authRouter);

app.use("/products", requireAuth, products);
app.use("/branches", requireAuth, branches);
app.use("/stock", requireAuth, stock);

const PORT = 3000;
app.listen(PORT, () => console.log(`API on http://localhost:${PORT}`));
