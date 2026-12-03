import { ZodError } from "zod";

export function errorHandler(err, req, res, next) {
  if (err instanceof ZodError) {
    return res.status(400).json({
      message: "Validation failed",
      errors: err.issues.map((i) => ({
        path: i.path.join("."),
        message: i.message,
      })),
    });
  }

  if (err.name === "SequelizeUniqueConstraintError") {
    return res.status(409).json({ message: "Email already in use" });
  }

  if (err.name === "SequelizeValidationError") {
    return res.status(400).json({ message: "Validation error" });
  }

  const status = err.status || err.statusCode || 500;
  if (status >= 500) {
    console.error(err);
  }

  res.status(status).json({
    message: status >= 500 ? "Internal server error" : err.message,
  });
}

export function notFoundHandler(req, res, next) {
  res.status(404).json({ message: "Not Found" });
}
