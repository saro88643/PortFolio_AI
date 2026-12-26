const request = require('supertest');
const app = require('../../src/app');

describe('System Health Check API', () => {
  it('GET /api/v1/health should return status 200 and healthy response', async () => {
    const res = await request(app).get('/api/v1/health');
    expect(res.statusCode).toEqual(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.status).toBe('healthy');
    expect(res.body.message).toContain('ProFolio AI Backend System Operating Normally');
  });

  it('GET /api/v1/nonexistent should return status 404', async () => {
    const res = await request(app).get('/api/v1/nonexistent');
    expect(res.statusCode).toEqual(404);
    expect(res.body.success).toBe(false);
  });
});
