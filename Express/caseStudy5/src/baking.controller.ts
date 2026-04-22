import { Request, Response } from 'express';
import crypto from 'crypto';

type BakingStatus = 'baking' | 'ready';

interface BakingOrder {
  id: string;
  status: BakingStatus;
  startedAt: number;
}

const orders: Record<string, BakingOrder> = {};

export const startBaking = (_req: Request, res: Response) => {
  const id = crypto.randomUUID();

  orders[id] = {
    id,
    status: 'baking',
    startedAt: Date.now(),
  };

  setTimeout(() => {
    const order = orders[id];
    if (order) {
      order.status = 'ready';
    }
  }, 5000);

  res.status(201).json(orders[id]);
};


export const getBakingStatus = (
  req: Request<{ id: string }>,
  res: Response
) => {
  const { id } = req.params;

  const order = orders[id];

  if (!order) {
    return res.status(404).json({ message: 'Order not found' });
  }

  res.json(order);
};
