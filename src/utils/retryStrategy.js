// src/utils/retryStrategy.js
const MAX_RETRIES = 3;

async function applyRetryStrategy(msg, err) {
  const retries = msg.properties.headers?.['x-retries'] || 0;
  if (retries >= MAX_RETRIES) {
    // Send to dead-letter queue
    channel.sendToQueue('leave.failed', msg.content, { headers: { error: err.message } });
    channel.ack(msg);
  } else {
    channel.nack(msg, false, false);
    // Requeue with retry header
    const newHeaders = { ...msg.properties.headers, 'x-retries': retries + 1 };
    channel.sendToQueue('leave.requested', msg.content, { headers: newHeaders, persistent: true });
  }
}