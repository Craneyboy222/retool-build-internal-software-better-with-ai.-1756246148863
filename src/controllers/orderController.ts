import { Request, Response } from 'express';
import { Order } from '../models/Order';
import { validateOrder } from '../validators/orderValidator';
import { logError } from '../utils/logger';

export const getOrder = async (req: Request, res: Response) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    logError(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const createOrder = async (req: Request, res: Response) => {
  try {
    const validationResult = validateOrder(req.body);
    if (!validationResult.isValid) {
      return res.status(400).json({ error: validationResult.errors });
    }
    const order = new Order(req.body);
    await order.save();
    res.status(201).json(order);
  } catch (error) {
    logError(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};