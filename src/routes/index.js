// src/routes/index.js
const express = require('express');
const router = express.Router();

// Controllers
const {
  createDepartment
} = require('../controllers/department.controller');

const {
  createEmployee,
  getEmployeeById,
  getEmployeesByDepartment
} = require('../controllers/employee.controller');

const {
  createLeaveRequest
} = require('../controllers/leaveRequest.controller');

// Department routes
router.post('/departments', createDepartment);

// Employee routes
router.post('/employees', createEmployee);
router.get('/employees/:id', getEmployeeById);
router.get('/departments/:id/employees', getEmployeesByDepartment);

// Leave Request routes
router.post('/leave-requests', createLeaveRequest);

module.exports = router;