import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import { config } from './config.js';
import authRoutes from './routes/auth.js';
import publicRoutes from './routes/public.js';
import adminRoutes from './routes/admin.js';

const app = express();

app.set('trust proxy', 1);
app.disable('x-powered-by');

app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false,
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  }),
);
app.use(compression());
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: false, limit: '1mb' }));
app.use(cookieParser());

// Never index the private admin console
app.use((req, res, next) => {
  if (req.path === '/admincms' || req.path.startsWith('/admincms/')) {
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  }
  next();
});

// Uploaded media
fs.mkdirSync(config.uploadDir, { recursive: true });
app.use('/uploads', express.static(config.uploadDir, { maxAge: '7d', fallthrough: true }));

// API
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api', publicRoutes);

app.use('/api', (_req, res) => res.status(404).json({ error: 'API route not found.' }));

// Built SPA + client-side routing fallback
const indexHtml = path.join(config.distDir, 'index.html');
if (fs.existsSync(indexHtml)) {
  app.use(express.static(config.distDir, { index: false, maxAge: '1h' }));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) return next();
    return res.sendFile(indexHtml);
  });
} else {
  app.get('*', (_req, res) => {
    res
      .status(200)
      .type('text')
      .send('API is running. Run "npm run build" to generate the frontend, or use the Vite dev server.');
  });
}

// Central error handler
// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  if (res.headersSent) return;
  console.error('[error]', err);
  const status = err.status || err.statusCode || 500;
  res.status(status).json({ error: status >= 500 ? 'Internal server error.' : err.message });
});

const server = app.listen(config.port, () => {
  console.log(`[server] Listening on http://localhost:${config.port} (${config.nodeEnv})`);
  console.log(`[server] Uploads dir: ${config.uploadDir}`);
});

function shutdown() {
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(1), 5000).unref();
}
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

export default app;
