import { getUser, updateUser } from '../services/user';
import { testUser } from '../test-utils/tests';

describe('User Service', () => {
  test('should fetch user details', async () => {
    const user = await getUser(testUser.id);
    expect(user.id).toBe(testUser.id);
    expect(user.username).toBe(testUser.username);
  });

  test('should update user details', async () => {
    const newDetails = { username: 'newUsername' };
    const updatedUser = await updateUser(testUser.id, newDetails);
    expect(updatedUser.username).toBe('newUsername');
  });
});