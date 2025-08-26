import { Pool } from 'pg';
import { Order } from '../models/Order';
import { BaseRepository } from './BaseRepository';

export class OrderRepository extends BaseRepository<Order> {
  constructor(pool: Pool) {
    super(pool, 'orders');
  }

  async findByUserId(userId: string): Promise<Order[]> {
    try {
      const result = await this.pool.query('SELECT * FROM orders WHERE user_id = $1', [userId]);
      return result.rows;
    } catch (error) {
      console.error('Error finding orders by user ID:', error);
      throw new Error('Database error');
    }
  }

  async create(order: Order): Promise<Order> {
    try {
      const result = await this.pool.query(
        'INSERT INTO orders (user_id, status, total) VALUES ($1, $2, $3) RETURNING *',
        [order.user_id, order.status, order.total]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error creating order:', error);
      throw new Error('Database error');
    }
  }

  async update(id: string, order: Partial<Order>): Promise<Order> {
    try {
      const fields = Object.keys(order);
      const values = Object.values(order);
      const setQuery = fields.map((field, index) => `${field} = $${index + 1}`).join(', ');
      const result = await this.pool.query(
        `UPDATE orders SET ${setQuery} WHERE id = $${fields.length + 1} RETURNING *`,
        [...values, id]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error updating order:', error);
      throw new Error('Database error');
    }
  }

  async delete(id: string): Promise<void> {
    try {
      await this.pool.query('DELETE FROM orders WHERE id = $1', [id]);
    } catch (error) {
      console.error('Error deleting order:', error);
      throw new Error('Database error');
    }
  }
}
