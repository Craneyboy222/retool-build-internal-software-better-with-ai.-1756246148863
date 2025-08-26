import { Client } from 'pg';

export const runMigrations = async (client: Client): Promise<void> => {
  const migrations = [
    'CREATE TABLE IF NOT EXISTS Users (id SERIAL PRIMARY KEY, username VARCHAR(255), email VARCHAR(255), password VARCHAR(255))',
    'CREATE TABLE IF NOT EXISTS Projects (id SERIAL PRIMARY KEY, name VARCHAR(255), userId INTEGER REFERENCES Users(id))'
    // Add other table creations and migrations
  ];

  for (const migration of migrations) {
    await client.query(migration);
  }
};