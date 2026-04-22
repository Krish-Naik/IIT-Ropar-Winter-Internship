import { z } from "zod";
import { RequestHandler } from "express";

export function validate(schema: z.ZodSchema): RequestHandler {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        status: "error",
        error: result.error.issues.at(0)?.message ?? "Invalid request data",
      });
    }

    req.body = result.data;
    next();
  };
}
