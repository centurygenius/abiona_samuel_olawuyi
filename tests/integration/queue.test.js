// tests/integration/queue.test.js
jest.mock('../../src/config/rabbitmq');

test('publishes to queue on leave creation', async () => {
  await request(app).post('/leave-requests').send({ employeeId: 1, startDate: '2023-01-01', endDate: '2023-01-03' });
  expect(publishToQueue).toHaveBeenCalledWith('leave.requested', expect.any(Object));
});