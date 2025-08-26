import { Pool } from 'pg';
import { Category } from '../models/Category';
import { BaseRepository } from './BaseRepository';

export class CategoryRepository extends BaseRepository<Category> {
  constructor(pool: Pool) {
    super(pool, 'categories');
  }

  async create(category: Category): Promise<Category> {
    try {
      const result = await this.pool.query(
        'INSERT INTO categories (name, description) VALUES ($1, $2) RETURNING *',
        [category.name, category.description]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error creating category:', error);
      throw new Error('Database error');
    }
  }

  async update(id: string, category: Partial<Category>): Promise<Category> {
    try {
      const fields = Object.keys(category);
      const values = Object.values(category);
      const setQuery = fields.map((field, index) => `${field} = $${index + 1}`).join(', ');
      const result = await this.pool.query(
        `UPDATE categories SET ${setQuery} WHERE id = $${fields.length + 1} RETURNING *`,
        [...values, id]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error updating category:', error);
      throw new Error('Database error');
    }
  }

  async delete(id: string): Promise<void> {
    try {
      await this.pool.query('DELETE FROM categories WHERE id = $1', [id]);
    } catch (error) {
      console.error('Error deleting category:', error);
      throw new Error('Database error');
    }
  }
}
