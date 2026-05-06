function decideAction(score) {
  if (score < 30) return { allowed: true, limit: 100 };
  if (score < 70) return { allowed: true, limit: 50 };
  if (score < 90) return { allowed: true, limit: 10 };

  return { allowed: false, limit: 0 };
}

module.exports = { decideAction };