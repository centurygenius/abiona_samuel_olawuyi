// src/config/rabbitmq.js
const amqp = require('amqplib');
let channel;

async function connectRabbitMQ() {
  const conn = await amqp.connect(process.env.RABBITMQ_URL || 'amqp://localhost');
  channel = await conn.createChannel();
  await channel.assertQueue('leave.requested', { durable: true });
  await channel.assertQueue('leave.processed', { durable: true });
  await channel.assertQueue('leave.failed', { durable: true });
}

function publishToQueue(queue, msg) {
  if (!channel) throw new Error('RabbitMQ not connected');
  return channel.sendToQueue(queue, Buffer.from(JSON.stringify(msg)), { persistent: true });
}

module.exports = { connectRabbitMQ, publishToQueue, channel };