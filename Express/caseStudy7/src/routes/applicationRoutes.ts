import { Router, Request, Response } from "express";
import { validationResult } from "express-validator";
import { applicationValidation } from "../validators/applicationValidation";

const router = Router();

router.post("/apply", applicationValidation,
    (req: Request, res: Response) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        res.json({ status: "Application received!" });
    }
);

export default router;
