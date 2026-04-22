import express, { Request, Response } from "express";
import eventsRouter from "./routes/events";
import classesRouter from "./routes/classes";
import contactRouter from "./routes/contact";

const app = express();

app.use(express.json());

// Route middlewares
app.use("/classes", classesRouter);
app.use("/events", eventsRouter);
app.use("/contact", contactRouter);

// Homepage route
app.get("/", (req: Request, res: Response) => {
  res.send("Welcome to Greenfield Community Center!");
});

const port = 3000;
app.listen(port, () => {
  console.log(`Community Center server running at http://localhost:${port}`);
});

export default app;
