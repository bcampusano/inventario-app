import { Router } from "express";
import { pool } from "../db.js";

const r = Router();

r.get("/", async (_req, res) => {
  const { rows } = await pool.query("SELECT * FROM products ORDER BY id");
  res.json(rows);
});

r.post("/", async (req, res) => {
  const { code, description } = req.body;
  if (!code || !description) return res.status(400).json({ message: "code, description requeridos" });
  const { rows } = await pool.query(
    "INSERT INTO products (code, description) VALUES ($1,$2) RETURNING *",
    [code, description]
  );
  res.status(201).json(rows[0]);
});

r.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { code, description } = req.body;
  const { rows } = await pool.query(
    "UPDATE products SET code=$1, description=$2 WHERE id=$3 RETURNING *",
    [code, description, id]
  );
  if (!rows[0]) return res.status(404).end();
  res.json(rows[0]);
});

r.delete("/:id", async (req, res) => {
  const { id } = req.params;
  const result = await pool.query("DELETE FROM products WHERE id=$1", [id]);
  res.status(result.rowCount ? 204 : 404).end();
});

export default r;
