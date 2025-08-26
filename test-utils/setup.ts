import { setupDatabase } from './helpers';

beforeAll(async () => {
  await setupDatabase();
});

afterAll(async () => {
  // Teardown logic if needed
});