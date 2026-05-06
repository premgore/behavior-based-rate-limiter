const memoryStore = new Map();

function addRequest(key, windowSize) {
  const now = Date.now();

  if (!memoryStore.has(key)) {
    memoryStore.set(key, []);
  }

  const timestamps = memoryStore.get(key);

  // remove old
  const filtered = timestamps.filter(ts => ts > now - windowSize);

  filtered.push(now);
  memoryStore.set(key, filtered);

  return filtered.length;
}

module.exports = { addRequest };