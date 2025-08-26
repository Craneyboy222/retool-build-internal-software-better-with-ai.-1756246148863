import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import jwt from 'jsonwebtoken';
import { validateOrder, OrderSchema } from '../validators/orderValidator';
import { logger } from '../utils/logger';
import { getUserFromToken } from '../utils/auth';

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT),
});

class OrderService {
  public async createOrder(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { error } = validateOrder(req.body);
      if (error) {
        logger.error('Validation error:', error.details);
        return res.status(400).json({ message: 'Invalid order data', details: error.details });
      }

      const user = getUserFromToken(req.headers.authorization);
      if (!user) {
        return res.status(401).json({ message: 'Unauthorized' });
      }

      const { productId, quantity } = req.body;

      const result = await pool.query(
        'INSERT INTO orders (user_id, product_id, quantity, status) VALUES ($1, $2, $3, $4) RETURNING *',
        [user.id, productId, quantity, 'pending']
      );

      logger.info('Order created:', result.rows[0]);
      res.status(201).json(result.rows[0]);
    } catch (error) {
      logger.error('Error creating order:', error);
      next(error);
    }
  }

  public async getOrder(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orderId = req.params.id;
      const user = getUserFromToken(req.headers.authorization);

      if (!user) {
        return res.status(401).json({ message: 'Unauthorized' });
      }

      const result = await pool.query('SELECT * FROM orders WHERE id = $1 AND user_id = $2', [orderId, user.id]);
      if (result.rows.length === 0) {
        return res.status(404).json({ message: 'Order not found' });
      }

      logger.info('Order retrieved:', result.rows[0]);
      res.json(result.rows[0]);
    } catch (error) {
      logger.error('Error retrieving order:', error);
      next(error);
    }
  }

  public async updateOrder(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orderId = req.params.id;
      const { error } = validateOrder(req.body);
      if (error) {
        logger.error('Validation error:', error.details);
        return res.status(400).json({ message: 'Invalid order data', details: error.details });
      }

      const user = getUserFromToken(req.headers.authorization);
      if (!user) {
        return res.status(401).json({ message: 'Unauthorized' });
      }

      const { productId, quantity, status } = req.body;

      const result = await pool.query(
        'UPDATE orders SET product_id = $1, quantity = $2, status = $3 WHERE id = $4 AND user_id = $5 RETURNING *',
        [productId, quantity, status, orderId, user.id]
      );

      if (result.rows.length === 0) {
        return res.status(404).json({ message: 'Order not found or not authorized' });
      }

      logger.info('Order updated:', result.rows[0]);
      res.json(result.rows[0]);
    } catch (error) {
      logger.error('Error updating order:', error);
      next(error);
    }
  }

  public async deleteOrder(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orderId = req.params.id;
      const user = getUserFromToken(req.headers.authorization);

      if (!user) {
        return res.status(401).json({ message: 'Unauthorized' });
      }

      const result = await pool.query('DELETE FROM orders WHERE id = $1 AND user_id = $2 RETURNING *', [orderId, user.id]);

      if (result.rows.length === 0) {
        return res.status(404).json({ message: 'Order not found or not authorized' });
      }

      logger.info('Order deleted:', result.rows[0]);
      res.json({ message: 'Order deleted successfully' });
    } catch (error) {
      logger.error('Error deleting order:', error);
      next(error);
    }
  }
}

export default new OrderService();
