// src/controllers/leaveRequest.controller.js
const { success, error } = require('../utils/responseWrapper');
const LeaveRequestService = require('../services/leaveRequest.service');

const leaveRequestService = new LeaveRequestService();

const createLeaveRequest = async (req, res) => {
  try {
    const leave = await leaveRequestService.createLeaveRequest(req.body);
    res.status(201).json(success(leave, 'Leave request created'));
  } catch (err) {
    res.status(400).json(error(err.message, 400));
  }
};

module.exports = { createLeaveRequest };