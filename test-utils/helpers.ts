import { Client } from 'pg';

export async function setupDatabase() {
  const client = new Client();
  await client.connect();
  await client.query('BEGIN');
  // Setup initial database state
  await client.query('COMMIT');
  await client.end();
}

export async function clearDatabase() {
  const client = new Client();
  await client.connect();
  await client.query('DELETE FROM users');
  await client.query('DELETE FROM projects');
  await client.end();
}