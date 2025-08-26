import request from 'supertest';
import app from '../app';

describe('API Endpoints', () => {
  test('POST /api/projects should create a new project', async () => {
    const response = await request(app)
      .post('/api/projects')
      .send({ name: 'New Project' })
      .expect(201);
    expect(response.body.name).toBe('New Project');
  });

  test('GET /api/projects/:id should return project details', async () => {
    const response = await request(app).get('/api/projects/1').expect(200);
    expect(response.body.id).toBe(1);
  });
});