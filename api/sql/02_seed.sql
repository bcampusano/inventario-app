INSERT INTO products (code, description) VALUES
  ('P-001','Producto de ejemplo 1'),
  ('P-002','Producto de ejemplo 2')
ON CONFLICT DO NOTHING;

INSERT INTO branches (code, description) VALUES
  ('SCL','Sucursal Santiago'),
  ('CCH','Sucursal Concepción')
ON CONFLICT DO NOTHING;

INSERT INTO stock (product_id, branch_id, quantity)
SELECT p.id, b.id, 10
FROM products p CROSS JOIN branches b
ON CONFLICT DO NOTHING;
