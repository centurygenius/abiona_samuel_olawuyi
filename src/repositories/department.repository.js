// src/repositories/department.repository.js
const { getRepository } = require('typeorm');
const Department = require('../models/Department');

class DepartmentRepository {
  constructor() {
    this.repo = getRepository(Department, undefined);
  }

  async create(data) {
    const dept = this.repo.create(data);
    return await this.repo.save(dept);
  }

  async findById(id) {
    return await this.repo.findOne({ where: { id } });
  }
}

module.exports = DepartmentRepository;