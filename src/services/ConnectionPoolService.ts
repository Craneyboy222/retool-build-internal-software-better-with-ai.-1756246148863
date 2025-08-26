import { Pool } from 'pg';

class ConnectionPoolService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false },
      max: 20,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 2000
    });
  }

  getPool(): Pool {
    return this.pool;
  }
}

export default new ConnectionPoolService();