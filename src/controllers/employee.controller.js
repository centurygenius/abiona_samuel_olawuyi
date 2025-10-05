// src/controllers/employee.controller.js
const { success, error } = require('../utils/responseWrapper');
const EmployeeService = require('../services/employee.service');

const employeeService = new EmployeeService();

const createEmployee = async (req, res) => {
  try {
    const employee = await employeeService.createEmployee(req.body);
    res.status(201).json(success(employee, 'Employee created'));
  } catch (err) {
    res.status(400).json(error(err.message, 400));
  }
};

const getEmployeeById = async (req, res) => {
  try {
    const { id } = req.params;
    const employee = await employeeService.getEmployeeWithLeaves(id);
    if (!employee) {
      return res.status(404).json(error('Employee not found', 404));
    }
    res.json(success(employee));
  } catch (err) {
    res.status(500).json(error(err.message));
  }
};

const getEmployeesByDepartment = async (req, res) => {
  try {
    const { id: departmentId } = req.params;
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    if (page < 1 || limit < 1) {
      return res.status(400).json(error('Invalid page or limit', 400));
    }

    const { employees, total } = await employeeService.getEmployeesByDepartment(departmentId, page, limit);
    res.json(success({
      data: employees,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    }));
  } catch (err) {
    res.status(500).json(error(err.message));
  }
};

module.exports = {
  createEmployee,
  getEmployeeById,
  getEmployeesByDepartment
};