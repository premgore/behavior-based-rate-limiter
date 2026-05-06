const { analyzeBehavior } = require('../services/behaviorService');
const { calculateRisk } = require('../services/riskEngine');
const { decideAction } = require('../services/limiterService');

async function rateLimiter(req, res, next) {
  const userId = req.ip;
  const route = req.path;

  const behavior = await analyzeBehavior(userId, route);
  const risk = calculateRisk(behavior);
  const decision = decideAction(risk);

  console.log({
    userId,
    behavior,
    risk,
    decision
  });

  if (!decision.allowed) {
    return res.status(429).json({
      error: 'Too many requests',
      riskScore: risk
    });
  }

  next();
}

module.exports = rateLimiter;