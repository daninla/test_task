import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import type { RequestHandler } from "express";
import type { AuthResponse } from "../types/auth.js";
import type { LoginInput, RegisterInput } from "../utils/schemas/index.js";
import { User } from "../db/models/index.js";

function signToken(id: number): string {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("JWT_SECRET is not configured");
  return jwt.sign({ id }, secret, { expiresIn: (process.env.JWT_EXPIRES_IN || "7d") as jwt.SignOptions["expiresIn"] });
}

function publicUser(user: User) {
  return { id: user.id, email: user.email };
}

export const register: RequestHandler<Record<string, never>, AuthResponse, RegisterInput> = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      const error = Object.assign(new Error("Email already in use"), { status: 409 });
      throw error;
    }

    const user = await User.create({ email, password: await bcrypt.hash(password, 10) });
    res.status(201).json({ token: signToken(user.id), user: publicUser(user) });
  } catch (error) {
    next(error);
  }
};

export const login: RequestHandler<Record<string, never>, AuthResponse, LoginInput> = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      const error = Object.assign(new Error("Invalid credentials"), { status: 401 });
      throw error;
    }

    res.json({ token: signToken(user.id), user: publicUser(user) });
  } catch (error) {
    next(error);
  }
};
