import { Router, Request, Response } from "express";

const router = Router();

interface Product {
  id: string;
  name: string;
  price: number;
  inStock: boolean;
}

let products: Product[] = [
  { id: "1", name: "Bananas", price: 1.5, inStock: true },
  { id: "2", name: "Apples", price: 2.0, inStock: false },
];

router.patch("/:id/inStock", (req: Request, res: Response) => {
  const product = products.find((p) => p.id === req.params.id);

  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  const { inStock } = req.body;

  if (typeof inStock !== "boolean") {
    return res.status(400).json({
      error: "inStock must be a boolean",
    });
  }

  product.inStock = inStock;
  res.status(200).json(product);
});

export default router;
