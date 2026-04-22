import { Router, Request, Response } from "express";

const router = Router();

router.get("/", (req: Request, res: Response) => {
  res.json({
    Phone: "123-456-7890",
    Email: "greenfield@xyz.com",
  });
});

export default router;
