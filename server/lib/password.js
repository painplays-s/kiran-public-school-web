import path from 'node:path';
import { pathToFileURL } from 'node:url';
import bcrypt from 'bcryptjs';
import { config } from '../config.js';

/**
 * Verify the single configured admin account.
 * Prefers a bcrypt hash (ADMIN_PASSWORD_HASH). Falls back to plaintext
 * ADMIN_PASSWORD only for local development convenience.
 */
export async function verifyCredentials(username, password) {
  if (!username || !password) return false;
  if (username !== config.adminUsername) return false;

  if (config.adminPasswordHash) {
    return bcrypt.compare(password, config.adminPasswordHash);
  }

  if (config.adminPassword) {
    return password === config.adminPassword;
  }

  return false;
}

const isDirectRun =
  process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isDirectRun) {
  const plain = process.argv[2];
  if (!plain) {
    console.error('Usage: node server/lib/password.js "YourStrongPassword"');
    process.exit(1);
  }
  const hash = bcrypt.hashSync(plain, 12);
  console.log(hash);
}
