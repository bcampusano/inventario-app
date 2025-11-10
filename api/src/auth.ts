import { Router, Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export const authRouter = Router();

authRouter.post("/login", (req: Request, res: Response) => {
  const { email, password } = req.body || {};
  if (
    email === process.env.LOGIN_EMAIL &&
    password === process.env.LOGIN_PASSWORD
  ) {
    const token = jwt.sign({ email }, process.env.JWT_SECRET as string, { expiresIn: "8h" });
    return res.json({ token });
  }
  return res.status(401).json({ message: "Credenciales inválidas" });
});

export function requireAuth(req: any, res: Response, next: NextFunction) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return res.status(401).json({ message: "No autorizado" });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET as string);
    next();
  } catch {
    res.status(401).json({ message: "Token inválido" });
  }
}
