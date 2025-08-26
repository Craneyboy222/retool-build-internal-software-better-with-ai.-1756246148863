export const ConnectionPoolConfig = {
  maxConnections: 100, // Maximum number of connections in the pool
  idleTimeoutMillis: 30000, // Number of milliseconds a connection is idle before being released
  connectionTimeoutMillis: 2000, // Number of milliseconds to wait when acquiring a connection
  testOnBorrow: true, // Test connection before borrowing
  validationQuery: 'SELECT 1' // Query to validate the connection
};