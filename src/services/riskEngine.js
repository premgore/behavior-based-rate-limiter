function calculateRisk(data) {
  let score = 0;

  // High traffic
  if (data.requestsLastMinute > 100) score += 30;

  // Burst / aggressive
  if (data.requestsLastMinute > 200) score += 50;

  // Endpoint abuse
  if (data.sameRouteRatio > 0.8) score += 20;

  return score;
}

module.exports = { calculateRisk };