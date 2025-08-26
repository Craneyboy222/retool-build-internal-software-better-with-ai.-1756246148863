import request from 'supertest';
import app from '../app';
import { testUser } from '../test-utils/tests';

describe('Auth Integration', () => {
  test('should login and return JWT token', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({ username: testUser.username, password: testUser.password })
      .expect(200);
    expect(response.body.token).toBeDefined();
  });
});