// src/workers/leaveRequest.worker.js
const { channel } = require('../config/rabbitmq');
const LeaveRequestRepository = require('../repositories/leaveRequest.repository');
const { applyRetryStrategy } = require('../utils/retryStrategy');
const { isProcessed } = require('../utils/idempotency');

const leaveRepo = new LeaveRequestRepository();

async function processLeaveRequest(msg) {
  if (!msg) return;

  const content = JSON.parse(msg.content.toString());
  const { leaveId, idempotencyKey } = content;

  try {
    if (await isProcessed(idempotencyKey)) {
      channel.ack(msg);
      return;
    }

    const leave = await leaveRepo.findById(leaveId);
    if (!leave) throw new Error('Leave not found');

    const startDate = new Date(leave.startDate);
    const endDate = new Date(leave.endDate);
    const diffTime = Math.abs(endDate - startDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    let newStatus = 'PENDING_APPROVAL';
    if (diffDays <= 2) newStatus = 'APPROVED';

    await leaveRepo.updateStatus(leaveId, newStatus);
    await markAsProcessed(idempotencyKey);

    channel.ack(msg);
  } catch (err) {
    await applyRetryStrategy(msg, err);
  }
}

channel.consume('leave.requested', processLeaveRequest, { noAck: false });