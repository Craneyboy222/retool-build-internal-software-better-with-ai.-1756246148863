import { Pool } from 'pg';

export class BaseRepository<T> {
  protected pool: Pool;
  private tableName: string;

  constructor(pool: Pool, tableName: string) {
    this.pool = pool;
    this.tableName = tableName;
  }

  async findAll(): Promise<T[]> {
    try {
      const result = await this.pool.query(`SELECT * FROM ${this.tableName}`);
      return result.rows;
    } catch (error) {
      console.error(`Error fetching all records from ${this.tableName}:`, error);
      throw new Error('Database error');
    }
  }

  async findById(id: string): Promise<T | null> {
    try {
      const result = await this.pool.query(`SELECT * FROM ${this.tableName} WHERE id = $1`, [id]);
      return result.rows[0] || null;
    } catch (error) {
      console.error(`Error finding record by ID in ${this.tableName}:`, error);
      throw new Error('Database error');
    }
  }
}
