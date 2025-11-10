import { Router } from "express";
import { pool } from "../db.js";
const r = Router();

r.get("/", async (_req, res) => {
  const { rows } = await pool.query(`
    SELECT s.product_id, p.code AS product_code, p.description AS product_desc,
           s.branch_id, b.code AS branch_code, b.description AS branch_desc,
           s.quantity
    FROM stock s
    JOIN products p ON p.id=s.product_id
    JOIN branches b ON b.id=s.branch_id
    ORDER BY p.code, b.code
  `);
  res.json(rows);
});

r.put("/", async (req, res) => {
  const { product_id, branch_id, quantity } = req.body;
  if (!product_id || !branch_id || quantity == null)
    return res.status(400).json({ message: "product_id, branch_id, quantity requeridos" });

  const { rows } = await pool.query(
    `INSERT INTO stock(product_id, branch_id, quantity)
     VALUES ($1,$2,$3)
     ON CONFLICT (product_id, branch_id)
     DO UPDATE SET quantity=EXCLUDED.quantity
     RETURNING *`,
    [product_id, branch_id, quantity]
  );
  res.json(rows[0]);
});

r.delete("/", async (req, res) => {
  const { product_id, branch_id } = req.body;
  if (!product_id || !branch_id) return res.status(400).json({ message: "product_id, branch_id requeridos" });
  const result = await pool.query(
    "DELETE FROM stock WHERE product_id=$1 AND branch_id=$2",
    [product_id, branch_id]
  );
  res.status(result.rowCount ? 204 : 404).end();
});

export default r;
