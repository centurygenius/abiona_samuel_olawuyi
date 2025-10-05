// tests/integration/api.test.js
const request = require('supertest');
const app = require('../../src/app');

test('GET /employees/:id returns employee with leave history', async () => {
  const res = await request(app).get('/employees/123');
  expect(res.statusCode).toBe(200);
  expect(res.body.data.leaveRequests).toBeDefined();
});