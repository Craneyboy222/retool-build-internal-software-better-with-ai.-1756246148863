import request from 'supertest';
import app from '../app';
import { testUser } from '../test-utils/tests';

describe('User Integration', () => {
  test('GET /api/users/:id should return user data', async () => {
    const response = await request(app).get(`/api/users/${testUser.id}`).expect(200);
    expect(response.body.id).toBe(testUser.id);
  });
});