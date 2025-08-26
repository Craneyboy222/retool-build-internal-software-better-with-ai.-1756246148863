import { Pool } from 'pg';
import { Product } from '../models/Product';
import { BaseRepository } from './BaseRepository';

export class ProductRepository extends BaseRepository<Product> {
  constructor(pool: Pool) {
    super(pool, 'products');
  }

  async findByCategoryId(categoryId: string): Promise<Product[]> {
    try {
      const result = await this.pool.query('SELECT * FROM products WHERE category_id = $1', [categoryId]);
      return result.rows;
    } catch (error) {
      console.error('Error finding products by category ID:', error);
      throw new Error('Database error');
    }
  }

  async create(product: Product): Promise<Product> {
    try {
      const result = await this.pool.query(
        'INSERT INTO products (name, description, price, category_id) VALUES ($1, $2, $3, $4) RETURNING *',
        [product.name, product.description, product.price, product.category_id]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error creating product:', error);
      throw new Error('Database error');
    }
  }

  async update(id: string, product: Partial<Product>): Promise<Product> {
    try {
      const fields = Object.keys(product);
      const values = Object.values(product);
      const setQuery = fields.map((field, index) => `${field} = $${index + 1}`).join(', ');
      const result = await this.pool.query(
        `UPDATE products SET ${setQuery} WHERE id = $${fields.length + 1} RETURNING *`,
        [...values, id]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error updating product:', error);
      throw new Error('Database error');
    }
  }

  async delete(id: string): Promise<void> {
    try {
      await this.pool.query('DELETE FROM products WHERE id = $1', [id]);
    } catch (error) {
      console.error('Error deleting product:', error);
      throw new Error('Database error');
    }
  }
}
