// src/controllers/department.controller.js
const { success, error } = require('../utils/responseWrapper');
const DepartmentService = require('../services/department.service');

const departmentService = new DepartmentService();

const createDepartment = async (req, res) => {
  try {
    const department = await departmentService.createDepartment(req.body);
    res.status(201).json(success(department, 'Department created'));
  } catch (err) {
    res.status(400).json(error(err.message, 400));
  }
};

module.exports = { createDepartment };