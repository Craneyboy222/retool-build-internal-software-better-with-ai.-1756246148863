import { Pool } from 'pg';

export const testDatabaseConnection = new Pool({
  database: 'test_db',
  user: 'test_user',
  password: 'test_password',
  host: 'localhost',
  port: 5432,
});

export const userFixture = {
  id: '1',
  name: 'John Doe',
  email: 'john.doe@example.com',
};

export const projectFixture = {
  id: '1',
  name: 'Test Project',
};