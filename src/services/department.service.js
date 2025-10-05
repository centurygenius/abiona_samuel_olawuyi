// src/services/department.service.js
const DepartmentRepository = require('../repositories/department.repository');

class DepartmentService {
  constructor() {
    this.departmentRepo = new DepartmentRepository();
  }

  async createDepartment(data) {
    if (!data.name) throw new Error('Department name is required');
    const existing = await this.departmentRepo.findById(data.name); // Optional: check by name uniqueness if needed
    // For simplicity, we allow duplicate names; enforce via DB unique constraint if needed
    return await this.departmentRepo.create(data);
  }
}

module.exports = DepartmentService;