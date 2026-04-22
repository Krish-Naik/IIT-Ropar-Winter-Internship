import express from "express";
import applicationRoutes from "./routes/applicationRoutes";

const app = express();

app.use(express.json());
app.use(applicationRoutes);
app.listen(3000, () => {
  console.log("BrightFuture Admissions server running on port 3000");
});

export default app;
