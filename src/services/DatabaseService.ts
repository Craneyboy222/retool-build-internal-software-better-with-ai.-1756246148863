import { Pool } from 'pg';
import { validateData } from '../lib/validation';

class DatabaseService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false }
    });
  }

  async executeQuery(query: string, params: any[] = []): Promise<any> {
    const client = await this.pool.connect();
    try {
      const res = await client.query(query, params);
      return res.rows;
    } catch (error) {
      console.error('Query execution error', error);
      throw error;
    } finally {
      client.release();
    }
  }

  async createRecord(table: string, data: object): Promise<any> {
    validateData(table, data);
    const keys = Object.keys(data);
    const values = Object.values(data);
    const query = `INSERT INTO ${table} (${keys.join(', ')}) VALUES (${keys.map((_, i) => `$${i + 1}`).join(', ')}) RETURNING *`;
    return this.executeQuery(query, values);
  }

  // Other CRUD operations can be added here
}

export default new DatabaseService();