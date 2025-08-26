import { Pool } from 'pg';
import { runMigrations } from '../lib/migrations';

class MigrationService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false }
    });
  }

  async migrate(): Promise<void> {
    const client = await this.pool.connect();
    try {
      await runMigrations(client);
      console.log('Migrations applied successfully');
    } catch (error) {
      console.error('Migration error', error);
      throw error;
    } finally {
      client.release();
    }
  }
}

export default new MigrationService();