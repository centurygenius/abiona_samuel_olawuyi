// src/services/employee.service.js
const EmployeeRepository = require('../repositories/employee.repository');
const DepartmentRepository = require('../repositories/department.repository');
const LeaveRequestRepository = require('../repositories/leaveRequest.repository');

class EmployeeService {
  constructor() {
    this.employeeRepo = new EmployeeRepository();
    this.departmentRepo = new DepartmentRepository();
    this.leaveRepo = new LeaveRequestRepository();
  }

  async createEmployee(data) {
    const { name, email, departmentId } = data;
    if (!name || !email || !departmentId) {
      throw new Error('Name, email, and departmentId are required');
    }

    const dept = await this.departmentRepo.findById(departmentId);
    if (!dept) throw new Error('Department not found');

    return await this.employeeRepo.create(data);
  }

  async getEmployeeWithLeaves(id) {
    const employee = await this.employeeRepo.findById(id);
    if (!employee) return null;

    const leaves = await this.leaveRepo.findByEmployeeId(id);
    return { ...employee, leaveRequests: leaves };
  }

  async getEmployeesByDepartment(departmentId, page, limit) {
    const dept = await this.departmentRepo.findById(departmentId);
    if (!dept) throw new Error('Department not found');

    const [employees, total] = await this.employeeRepo.findByDepartment(departmentId, page, limit);
    return { employees, total };
  }
}

module.exports = EmployeeService;