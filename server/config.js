import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const nodeEnv = process.env.NODE_ENV || 'development';

export const config = {
  root,
  isProd: nodeEnv === 'production',
  nodeEnv,
  port: Number(process.env.PORT || 3000),
  siteDomain: (process.env.SITE_DOMAIN || 'https://www.kpsmirza.in').replace(/\/+$/, ''),
  db: {
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || '',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || '',
  },
  jwtSecret: process.env.JWT_SECRET || 'dev-insecure-secret-change-me',
  adminUsername: process.env.ADMIN_USERNAME || 'admin',
  adminPasswordHash: process.env.ADMIN_PASSWORD_HASH || '',
  adminPassword: process.env.ADMIN_PASSWORD || '',
  uploadDir: process.env.UPLOAD_DIR
    ? path.resolve(process.env.UPLOAD_DIR)
    : path.join(root, 'uploads'),
  distDir: path.join(root, 'dist'),
  sqlDir: path.join(__dirname, 'sql'),
};

export default config;

