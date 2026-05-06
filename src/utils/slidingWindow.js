const { getClient } = require('../config/redis');
const fallback = require('../services/fallbackStore');

async function addRequest(key, windowSize) {
  const now = Date.now();
  const redis = getClient();

  try {
    await redis.zAdd(key, [{ score: now, value: now.toString() }]);
    await redis.zRemRangeByScore(key, 0, now - windowSize);

    return await redis.zCard(key);
  } catch (err) {
    console.warn('⚠️ Redis failed, using fallback');
    return fallback.addRequest(key, windowSize);
  }
}

module.exports = { addRequest };