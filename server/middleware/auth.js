import jwt from 'jsonwebtoken';
import { config } from '../config.js';

const COOKIE_NAME = 'kps_admin';
const MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

export function signSession(username) {
  return jwt.sign({ sub: username }, config.jwtSecret, { expiresIn: '7d' });
}

export function setSessionCookie(res, token) {
  res.cookie(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: config.isProd,
    path: '/',
    maxAge: MAX_AGE_MS,
  });
}

export function clearSessionCookie(res) {
  res.clearCookie(COOKIE_NAME, {
    httpOnly: true,
    sameSite: 'lax',
    secure: config.isProd,
    path: '/',
  });
}

export function readSession(req) {
  const token = req.cookies?.[COOKIE_NAME];
  if (!token) return null;
  try {
    return jwt.verify(token, config.jwtSecret);
  } catch {
    return null;
  }
}

export function requireAuth(req, res, next) {
  const session = readSession(req);
  if (!session) {
    return res.status(401).json({ error: 'Authentication required.' });
  }
  req.admin = { username: session.sub };
  return next();
}

/**
 * Lightweight CSRF defence for cookie-authenticated mutating requests:
 * the Origin/Referer host must match this host or the configured site domain.
 */
export function originGuard(req, res, next) {
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) return next();

  const expectedHost = req.headers.host;
  const siteHost = (() => {
    try {
      return new URL(config.siteDomain).host;
    } catch {
      return null;
    }
  })();

  const origin = req.headers.origin || req.headers.referer;
  if (!origin) return next();

  try {
    const originHost = new URL(origin).host;
    if (originHost === expectedHost || originHost === siteHost) return next();
  } catch {
    /* fall through */
  }

  return res.status(403).json({ error: 'Blocked cross-site request.' });
}
