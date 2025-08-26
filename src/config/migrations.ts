import { join } from 'path';

export const migrationsConfig = {
  directory: join(__dirname, '../migrations'),
  tableName: 'knex_migrations',
  stub: join(__dirname, '../migrations/migration.stub')
};