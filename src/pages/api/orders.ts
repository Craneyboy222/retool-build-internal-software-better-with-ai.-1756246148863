import { NextApiRequest, NextApiResponse } from 'next';
import { getOrders, createOrder } from '../../services/orderService';
import { authenticate } from '../../middleware/auth';

export default authenticate(async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    if (req.method === 'GET') {
      const orders = await getOrders();
      return res.status(200).json(orders);
    }
    if (req.method === 'POST') {
      const { productId, quantity } = req.body;
      if (!productId || typeof quantity !== 'number') {
        return res.status(400).json({ error: 'Product ID and quantity required' });
      }
      const newOrder = await createOrder({ productId, quantity });
      return res.status(201).json(newOrder);
    }
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error('Order error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
})