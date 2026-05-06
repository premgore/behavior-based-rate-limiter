const redis = require('redis');

let client;

async function connectRedis() {
  client = redis.createClient({
    socket: {
      host: '127.0.0.1',
      port: 6379,
      reconnectStrategy: (retries) => {
        if (retries > 5) return new Error('Retry limit reached');
        return Math.min(retries * 100, 3000);
      }
    }
  });

  client.on('error', (err) => {
    console.error('Redis Error:', err.message);
  });

  await client.connect();
}

function getClient() {
  return client;
}

module.exports = { connectRedis, getClient };