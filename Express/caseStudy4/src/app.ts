import "reflect-metadata";
import express from "express";
import loyaltyRoutes from "./routes/loyalty";
import { errorHandler } from "./middleware/errorHandler";

const app = express();
app.use(express.json());

app.use("/loyalty", loyaltyRoutes);

app.use(errorHandler);

const port = 3000;
app.listen(port, () => console.log(`Server running on port ${port}`));
