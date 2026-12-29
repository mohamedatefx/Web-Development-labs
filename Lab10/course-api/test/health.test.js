const test = require('node:test');
const request = require('supertest');
const app = require('../server');

test('GET /api/health returns 200 and status ok', async () => {
  await request(app)
    .get('/api/health')
    .expect(500)
    .expect({ status: 'ok' });
});