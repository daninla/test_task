import type { RequestHandler } from "express";
import jwt from "jsonwebtoken";

const auth: RequestHandler = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) {
    res.status(401).json({ message: "No token provided" });
    return;
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    res.status(500).json({ message: "JWT_SECRET is not configured" });
    return;
  }

  try {
    const payload = jwt.verify(header.slice("Bearer ".length), secret);
    if (typeof payload === "string" || typeof payload.id !== "number") {
      res.status(401).json({ message: "Invalid or expired token" });
      return;
    }
    req.userId = payload.id;
    next();
  } catch {
    res.status(401).json({ message: "Invalid or expired token" });
  }
};

export default auth;
