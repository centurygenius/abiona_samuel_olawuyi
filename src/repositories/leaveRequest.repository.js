// src/repositories/leaveRequest.repository.js
const { getRepository } = require('typeorm');
const LeaveRequest = require('../models/LeaveRequest');

class LeaveRequestRepository {
  constructor() {
    this.repo = getRepository(LeaveRequest);
  }

  async create(data) {
    const leave = this.repo.create(data);
    return await this.repo.save(leave);
  }

  async findById(id) {
    return await this.repo.findOne({ where: { id } });
  }

  async findByIdempotencyKey(key) {
    return await this.repo.findOne({ where: { idempotencyKey: key } });
  }

  async updateStatus(id, status) {
    await this.repo.update(id, { status });
    return await this.findById(id);
  }

  async findByEmployeeId(employeeId) {
    return await this.repo.find({ where: { employeeId }, order: { createdAt: 'DESC' } });
  }
}

module.exports = LeaveRequestRepository;