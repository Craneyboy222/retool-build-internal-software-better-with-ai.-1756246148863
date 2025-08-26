import { Pool } from 'pg';
import { Review } from '../models/Review';
import { BaseRepository } from './BaseRepository';

export class ReviewRepository extends BaseRepository<Review> {
  constructor(pool: Pool) {
    super(pool, 'reviews');
  }

  async findByProductId(productId: string): Promise<Review[]> {
    try {
      const result = await this.pool.query('SELECT * FROM reviews WHERE product_id = $1', [productId]);
      return result.rows;
    } catch (error) {
      console.error('Error finding reviews by product ID:', error);
      throw new Error('Database error');
    }
  }

  async create(review: Review): Promise<Review> {
    try {
      const result = await this.pool.query(
        'INSERT INTO reviews (product_id, user_id, rating, comment) VALUES ($1, $2, $3, $4) RETURNING *',
        [review.product_id, review.user_id, review.rating, review.comment]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error creating review:', error);
      throw new Error('Database error');
    }
  }

  async update(id: string, review: Partial<Review>): Promise<Review> {
    try {
      const fields = Object.keys(review);
      const values = Object.values(review);
      const setQuery = fields.map((field, index) => `${field} = $${index + 1}`).join(', ');
      const result = await this.pool.query(
        `UPDATE reviews SET ${setQuery} WHERE id = $${fields.length + 1} RETURNING *`,
        [...values, id]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error updating review:', error);
      throw new Error('Database error');
    }
  }

  async delete(id: string): Promise<void> {
    try {
      await this.pool.query('DELETE FROM reviews WHERE id = $1', [id]);
    } catch (error) {
      console.error('Error deleting review:', error);
      throw new Error('Database error');
    }
  }
}
