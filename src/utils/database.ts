import { Pool } from 'pg';
import { Logger } from './logger';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

export async function query(text: string, params: any[]) {
  const start = Date.now();
  try {
    const res = await pool.query(text, params);
    const duration = Date.now() - start;
    Logger.info('executed query', { text, duration, rows: res.rowCount });
    return res;
  } catch (err) {
    Logger.error('error in query', { text, params, err });
    throw err;
  }
}

export async function getClient() {
  const client = await pool.connect();
  const query = client.query;
  const release = client.release;

  // set a timeout of 5 seconds, after which we will log this client's last query
  const timeout = setTimeout(() => {
    Logger.warn('A client has been checked out for more than 5 seconds!');
    Logger.warn(`The last executed query on this client was: ${client.lastQuery}`);
  }, 5000);

  // monkey patch the query method to keep track of the last query executed
  client.query = (...args) => {
    client.lastQuery = args;
    return query.apply(client, args);
  };

  client.release = () => {
    // clear our timeout
    clearTimeout(timeout);
    // set the methods back to their old un-monkey-patched version
    client.query = query;
    client.release = release;
    return release.apply(client);
  };

  return client;
}
