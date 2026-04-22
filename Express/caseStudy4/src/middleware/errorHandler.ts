import { Request, Response, NextFunction } from "express";

export class ApiError extends Error {
  constructor(public statusCode: number, message: string) {
    super(message);
  }
}

export function errorHandler(err: Error, req: Request, res: Response, next: NextFunction) {
  if ("statusCode" in err) {
    const e = err as ApiError;
    return res.status(e.statusCode).json({ status: "error", error: e.message });
  }
  console.error(err);
  res.status(500).json({ status: "error", error: "Internal server error" });
}
