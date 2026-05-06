const { addRequest } = require('../utils/slidingWindow');

async function analyzeBehavior(userId, route) {
  const baseKey = `user:${userId}`;

  const total = await addRequest(`${baseKey}:total`, 60000);
  const routeHits = await addRequest(`${baseKey}:route:${route}`, 60000);

  return {
    requestsLastMinute: total,
    sameRouteRatio: routeHits / total
  };
}

module.exports = { analyzeBehavior };