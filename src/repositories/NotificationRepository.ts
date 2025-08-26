import { Pool } from 'pg';
import { Notification } from '../models/Notification';
import { BaseRepository } from './BaseRepository';

export class NotificationRepository extends BaseRepository<Notification> {
  constructor(pool: Pool) {
    super(pool, 'notifications');
  }

  async findByUserId(userId: string): Promise<Notification[]> {
    try {
      const result = await this.pool.query('SELECT * FROM notifications WHERE user_id = $1', [userId]);
      return result.rows;
    } catch (error) {
      console.error('Error finding notifications by user ID:', error);
      throw new Error('Database error');
    }
  }

  async create(notification: Notification): Promise<Notification> {
    try {
      const result = await this.pool.query(
        'INSERT INTO notifications (user_id, message, read) VALUES ($1, $2, $3) RETURNING *',
        [notification.user_id, notification.message, notification.read]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error creating notification:', error);
      throw new Error('Database error');
    }
  }

  async update(id: string, notification: Partial<Notification>): Promise<Notification> {
    try {
      const fields = Object.keys(notification);
      const values = Object.values(notification);
      const setQuery = fields.map((field, index) => `${field} = $${index + 1}`).join(', ');
      const result = await this.pool.query(
        `UPDATE notifications SET ${setQuery} WHERE id = $${fields.length + 1} RETURNING *`,
        [...values, id]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error updating notification:', error);
      throw new Error('Database error');
    }
  }

  async delete(id: string): Promise<void> {
    try {
      await this.pool.query('DELETE FROM notifications WHERE id = $1', [id]);
    } catch (error) {
      console.error('Error deleting notification:', error);
      throw new Error('Database error');
    }
  }
}
