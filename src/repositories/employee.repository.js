// src/repositories/employee.repository.js
const { getRepository } = require('typeorm');
const Employee = require('../models/Employee');

class EmployeeRepository {
  constructor() {
    this.repo = getRepository(Employee);
  }

  async create(data) {
    const employee = this.repo.create(data);
    return await this.repo.save(employee);
  }

  async findById(id) {
    return await this.repo.findOne({ where: { id }, relations: ['leaveRequests'] });
  }

  async findByDepartment(departmentId, page, limit) {
    const skip = (page - 1) * limit;
    return await this.repo.findAndCount({
      where: { departmentId },
      skip,
      take: limit
    });
  }
}

module.exports = EmployeeRepository;