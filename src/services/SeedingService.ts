import { Pool } from 'pg';

class SeedingService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false }
    });
  }

  async seed(): Promise<void> {
    const client = await this.pool.connect();
    try {
      // Example seed data insertion
      await client.query('INSERT INTO roles(name) VALUES($1)', ['admin']);
      console.log('Database seeded successfully');
    } catch (error) {
      console.error('Seeding error', error);
      throw error;
    } finally {
      client.release();
    }
  }
}

export default new SeedingService();