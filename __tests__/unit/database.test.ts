import { DatabaseService } from '../src/services/databaseService';
import { testDatabaseConnection } from '../test-utils/fixtures';

describe('Database Service Unit Tests', () => {
  let dbService: DatabaseService;

  beforeAll(() => {
    dbService = new DatabaseService(testDatabaseConnection);
  });

  test('should create a new user', async () => {
    const user = { id: '1', name: 'John Doe', email: 'john.doe@example.com' };
    await dbService.createUser(user);
    const fetchedUser = await dbService.getUserById('1');
    expect(fetchedUser).toEqual(user);
  });

  test('should retrieve all projects', async () => {
    const projects = await dbService.getProjects();
    expect(projects).toBeInstanceOf(Array);
  });

  // Additional unit tests for other CRUD operations
});