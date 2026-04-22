import express from "express";
import productRoutes from "./routes/products";

const app = express();

app.use(express.json());

app.use("/products", productRoutes);

const port = 3000;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

export default app;
