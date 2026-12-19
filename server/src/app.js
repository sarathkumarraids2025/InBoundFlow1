require('dotenv').config();
const path = require('path');
const fs = require('fs');
const express = require('express');
const cors = require('cors');
const routes = require('./routes');
const { AppError } = require('./utils/errors');

const app = express();
app.set('trust proxy', 1);

function getAllowedOrigins() {
  const raw = [
    process.env.CLIENT_ORIGIN || 'http://localhost:5173',
    process.env.RENDER_EXTERNAL_URL || '',
  ]
    .join(',')
    .split(',')
    .map((s) => s.trim().replace(/\/$/, ''))
    .filter(Boolean);
  return Array.from(new Set(raw));
}

const allowedOrigins = getAllowedOrigins();
app.use(
  cors({
    origin: (origin, cb) => {
      // Allow same-origin requests, server-to-server tools, and configured origins
      if (!origin || allowedOrigins.includes(origin.replace(/\/$/, ''))) return cb(null, true);
      return cb(new AppError(403, `CORS blocked for origin ${origin}`, 'CORS_BLOCKED'));
    },
    credentials: true,
  }),
);
app.use(express.json({ limit: '200kb' }));

app.get('/api/health', (_q, r) =>
  r.json({ status: 'ok', time: new Date().toISOString(), env: process.env.NODE_ENV || 'development' }),
);
app.use('/api', routes);
app.use('/api', (_q, _r, next) => next(new AppError(404, 'Endpoint not found', 'NOT_FOUND')));

// Serve built React frontend (single-service deployment for Render / production)
const clientDist = path.resolve(__dirname, '../../client/dist');
const serveClient = process.env.SERVE_CLIENT !== 'false' && fs.existsSync(path.join(clientDist, 'index.html'));
if (serveClient) {
  app.use(express.static(clientDist, { maxAge: '1h', index: false }));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/socket.io')) return next();
    res.sendFile(path.join(clientDist, 'index.html'));
  });
}

// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  if (err instanceof AppError) return res.status(err.status).json({ error: err.message, code: err.code });
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Malformed JSON body', code: 'VALIDATION' });
  if (err.code && String(err.code).startsWith('SQLITE_CONSTRAINT')) {
    return res.status(409).json({ error: `Database constraint violated: ${err.message}`, code: 'CONSTRAINT' });
  }
  console.error(err);
  res.status(500).json({ error: 'Internal server error', code: 'INTERNAL' });
});

app.getAllowedOrigins = getAllowedOrigins;
module.exports = app;
