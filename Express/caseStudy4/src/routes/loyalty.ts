import { Router, Request, Response } from "express";
import { z } from "zod";
import { validate } from "../middleware/validate";
import { ApiError } from "../middleware/errorHandler";
import { loyaltyMembers } from "../db/fakeDb";
import { TransferRequest, ApiResponse } from "../types/loyalty";

const router = Router();

const TransferSchema = z.object({
  fromCustomerId: z.string().uuid(),
  toCustomerId: z.string().uuid(),
  points: z.number().int().positive(),
});

router.post(
  "/transfer",
  validate(TransferSchema),
  (req: Request<{}, {}, TransferRequest>, res: Response<ApiResponse>) => {
    const { fromCustomerId, toCustomerId, points } = req.body;

    const fromMember = loyaltyMembers.find((m) => m.customerId === fromCustomerId);
    if (!fromMember) throw new ApiError(404, "Sender not found");

    const toMember = loyaltyMembers.find((m) => m.customerId === toCustomerId);
    if (!toMember) throw new ApiError(404, "Recipient not found");

    if (fromMember.points < points) throw new ApiError(400, "Insufficient points");

    fromMember.points -= points;
    toMember.points += points;

    res.json({
      status: "success",
      data: {
        fromCustomerId,
        toCustomerId,
        transferredPoints: points,
        remainingPoints: fromMember.points,
      },
    });
  }
);

export default router;
