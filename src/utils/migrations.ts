import { query } from './database';

export async function runMigration(migrationName: string, up: boolean) {
  try {
    const direction = up ? 'UP' : 'DOWN';
    const sql = `SELECT * FROM migrations WHERE name = $1 AND direction = $2`;
    const result = await query(sql, [migrationName, direction]);
    if (result.rowCount === 0) {
      throw new Error(`Migration not found: ${migrationName}`);
    }
    const migration = result.rows[0];
    await query(migration.sql);
    console.log(`Successfully ran migration: ${migrationName}`);
  } catch (err) {
    console.error(`Failed to run migration: ${migrationName}`, err);
    throw err;
  }
}
