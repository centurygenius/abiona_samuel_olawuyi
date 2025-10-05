// src/utils/idempotency.js
const processedKeys = new Set(); // In prod, use Redis

async function isProcessed(key) {
  return processedKeys.has(key);
}

async function markAsProcessed(key) {
  processedKeys.add(key);
}

module.exports = { isProcessed, markAsProcessed };