import { query } from './database';

export async function seedDatabase() {
  try {
    const usersSql = 'INSERT INTO Users (name, email) VALUES ($1, $2)';
    await query(usersSql, ['John Doe', 'john.doe@example.com']);
    await query(usersSql, ['Jane Smith', 'jane.smith@example.com']);
    console.log('Database seeding completed.');
  } catch (err) {
    console.error('Failed to seed database', err);
    throw err;
  }
}
