import { login, logout } from '../services/auth';
import { testUser } from '../test-utils/tests';

describe('Auth Service', () => {
  test('should login user with valid credentials', async () => {
    const response = await login(testUser.username, testUser.password);
    expect(response.token).toBeDefined();
  });

  test('should not login user with invalid credentials', async () => {
    await expect(login('invalidUser', 'invalidPass')).rejects.toThrow('Unauthorized');
  });

  test('should logout user', async () => {
    const response = await logout();
    expect(response.success).toBe(true);
  });
});