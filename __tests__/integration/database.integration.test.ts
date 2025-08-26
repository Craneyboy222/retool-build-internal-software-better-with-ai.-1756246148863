import request from 'supertest';
import { app } from '../src/app';

jest.test('../src/services/databaseService');

describe('Database Integration Tests', () => {
  test('GET /api/projects/:id should return project data', async () => {
    const response = await request(app).get('/api/projects/1');
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('id', '1');
  });

  test('POST /api/projects should create a new project', async () => {
    const newProject = { name: 'New Project' };
    const response = await request(app).post('/api/projects').send(newProject);
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('name', 'New Project');
  });

  // Additional integration tests for other endpoints
});