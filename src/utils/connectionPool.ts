import { Pool } from 'pg';
import { logError, logInfo } from './logging';

export function createConnectionPool(config: { host: string, port: number, user: string, password: string, database: string, max: number }): Pool {
  const pool = new Pool(config);
  pool.on('error', (err) => {
    logError('Unexpected error on idle client', err);
  });
  logInfo('Connection pool created');
  return pool;
}