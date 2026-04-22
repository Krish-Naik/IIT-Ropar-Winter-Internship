import { Router, Request, Response } from "express";

const router = Router();

router.get("/", (req: Request, res: Response) => {
  res.json([
    "Art Class - Tuesday 4pm",
    "Music Class - Thursday 3pm",
  ]);
});

export default router;
