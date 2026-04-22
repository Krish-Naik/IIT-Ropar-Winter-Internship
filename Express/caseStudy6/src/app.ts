import express, { Request, Response, NextFunction } from "express";

const app = express();

app.use(express.json());

function logDischargeRequest(req: Request, res: Response, next: NextFunction) {
  res.locals.dischargeLog = [
    { step: "requestReceived", time: new Date().toISOString() },
  ];
  next();
}

function doctorSignoffCheck(req: Request, res: Response, next: NextFunction) {
  if (!req.body.doctorSigned) {
    return res.status(400).json({
      error: "Doctor sign-off required before discharge",
    });
  }

  res.locals.dischargeLog.push({
    step: "doctorSignoff",
    time: new Date().toISOString(),
  });

  next();
}

function pharmacyReview(req: Request, res: Response, next: NextFunction) {
  if (!req.body.pharmacyChecked) {
    return res.status(400).json({
      error: "Pharmacy review required before discharge",
    });
  }

  res.locals.dischargeLog.push({
    step: "pharmacyReview",
    time: new Date().toISOString(),
  });

  next();
}

function insuranceApprovalCheck(
  req: Request,
  res: Response,
  next: NextFunction
) {
  if (!req.body.insuranceApproved) {
    return res.status(403).json({
      error: "Insurance approval required before discharge",
    });
  }

  res.locals.dischargeLog.push({
    step: "insuranceApproved",
    time: new Date().toISOString(),
  });

  next();
}

function followupCheck(req: Request, res: Response, next: NextFunction) {
  if (!req.body.followupScheduled) {
    return res.status(400).json({
      error: "Follow-up appointment must be scheduled",
    });
  }

  res.locals.dischargeLog.push({
    step: "followupScheduled",
    time: new Date().toISOString(),
  });

  next();
}

app.post(
  "/discharge",
  logDischargeRequest,
  doctorSignoffCheck,
  pharmacyReview,
  insuranceApprovalCheck,
  followupCheck,
  (req: Request, res: Response) => {
    res.locals.dischargeLog.push({
      step: "dischargeComplete",
      time: new Date().toISOString(),
    });

    res.json({
      status: "Discharge complete",
      patient: req.body.patientName,
      log: res.locals.dischargeLog,
    });
  }
);

app.listen(3000, () => {
  console.log("CityCare Hospital system running on port 3000");
});
