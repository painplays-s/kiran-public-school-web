import express from 'express';
import rateLimit from 'express-rate-limit';
import { verifyCredentials } from '../lib/password.js';
import {
  signSession,
  setSessionCookie,
  clearSessionCookie,
  readSession,
} from '../middleware/auth.js';

const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many login attempts. Please try again later.' },
});

router.post('/login', loginLimiter, async (req, res) => {
  const username = String(req.body?.username || '').trim();
  const password = String(req.body?.password || '');

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required.' });
  }

  const ok = await verifyCredentials(username, password);
  if (!ok) {
    return res.status(401).json({ error: 'Invalid username or password.' });
  }

  const token = signSession(username);
  setSessionCookie(res, token);
  return res.json({ user: { username } });
});

router.post('/logout', (_req, res) => {
  clearSessionCookie(res);
  res.json({ ok: true });
});

router.get('/me', (req, res) => {
  const session = readSession(req);
  if (!session) return res.json({ authenticated: false });
  return res.json({ authenticated: true, user: { username: session.sub } });
});

export default router;
