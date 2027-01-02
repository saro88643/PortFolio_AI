const request = require('supertest');
const app = require('../../src/app');

describe('Database Readiness API', () => {
  it('GET /api/v1/ready should return structured readiness response', async () => {
    const res = await request(app).get('/api/v1/ready');
    // State depends on whether DB is connected in test env
    expect(res.body).toHaveProperty('success');
    expect(res.body).toHaveProperty('message');
    expect(res.body).toHaveProperty('database');
  });
});
