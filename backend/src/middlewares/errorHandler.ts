import type { ErrorRequestHandler, RequestHandler } from "express";
import { UniqueConstraintError, ValidationError } from "sequelize";
import { ZodError } from "zod";

const errorHandler: ErrorRequestHandler = (error: unknown, _req, res, _next) => {
  if (error instanceof ZodError) {
    res.status(400).json({
      message: "Validation failed",
      errors: error.issues.map((issue) => ({ path: issue.path.join("."), message: issue.message })),
    });
    return;
  }
  if (error instanceof UniqueConstraintError) {
    res.status(409).json({ message: "Email already in use" });
    return;
  }
  if (error instanceof ValidationError) {
    res.status(400).json({ message: "Validation error" });
    return;
  }

  const knownError = error instanceof Error ? error as Error & { status?: number; statusCode?: number } : null;
  const status = knownError?.status ?? knownError?.statusCode ?? 500;
  if (status >= 500) console.error(error);
  res.status(status).json({
    message: status >= 500 ? "Internal server error" : knownError?.message ?? "Request failed",
  });
};

const notFoundHandler: RequestHandler = (_req, res) => {
  res.status(404).json({ message: "Not Found" });
};

export { errorHandler, notFoundHandler };
