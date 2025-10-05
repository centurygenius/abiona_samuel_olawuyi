// src/services/leaveRequest.service.js
const LeaveRequestRepository = require('../repositories/leaveRequest.repository');
const EmployeeRepository = require('../repositories/employee.repository');
const { publishToQueue } = require('../config/rabbitmq');
const { v4: uuidv4 } = require('uuid');

class LeaveRequestService {
  constructor() {
    this.leaveRepo = new LeaveRequestRepository();
    this.employeeRepo = new EmployeeRepository();
  }

  async createLeaveRequest(data) {
    const employee = await this.employeeRepo.findById(data.employeeId);
    if (!employee) throw new Error('Employee not found');

    const idempotencyKey = data.idempotencyKey || uuidv4();
    const existing = await this.leaveRepo.findByIdempotencyKey(idempotencyKey);
    if (existing) return existing;

    const leave = await this.leaveRepo.create({ ...data, idempotencyKey });
    await publishToQueue('leave.requested', { leaveId: leave.id, idempotencyKey });
    return leave;
  }
}

module.exports = LeaveRequestService;