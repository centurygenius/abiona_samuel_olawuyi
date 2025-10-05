// tests/unit/leaveRequest.service.test.js
const LeaveRequestService = require('../../src/services/leaveRequest.service');

jest.mock('../../src/repositories/employee.repository');
jest.mock('../../src/repositories/leaveRequest.repository');
jest.mock('../../src/config/rabbitmq');

test('auto-approves leave <= 2 days', () => {
  // Mock leave with 2-day diff
  // Assert status = APPROVED
});