require('dotenv').config();
const http = require('http');
const app = require('./app');
const db = require('./database/db');
const initSockets = require('./sockets');
const production = require('./services/production');
const { broadcast } = require('./services/events');

const PORT = Number(process.env.PORT) || 5000;
const HOST = process.env.HOST || '0.0.0.0';

if (db.prepare('SELECT COUNT(*) c FROM users').get().c === 0) {
  console.log('Empty database detected, seeding demo data...');
  require('./database/seed').run();
}

const server = http.createServer(app);
initSockets(server, app.getAllowedOrigins());
production.scanAlerts();

const alertTimer = setInterval(() => {
  production.scanAlerts();
  broadcast('alerts');
}, 60000);

server.listen(PORT, HOST, () => {
  const displayHost = HOST === '0.0.0.0' ? 'localhost' : HOST;
  console.log(`InboundFlow server running on http://${displayHost}:${PORT} (bound to ${HOST}:${PORT})`);
});

function shutdown(signal) {
  console.log(`${signal} received, shutting down gracefully...`);
  clearInterval(alertTimer);
  server.close(() => {
    try {
      db.close();
    } catch (_) {
      // Ignore close errors during shutdown
    }
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 10000).unref();
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
