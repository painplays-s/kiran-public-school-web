import fs from 'node:fs';
import path from 'node:path';
import mysql from 'mysql2/promise';
import { config } from '../config.js';

const file = path.join(config.sqlDir, '001_init.sql');

async function main() {
  if (!config.db.database) {
    console.error('Missing DB_NAME / DB_USER / DB_PASSWORD. Configure .env first.');
    process.exit(1);
  }

  const sql = fs.readFileSync(file, 'utf8');
  const conn = await mysql.createConnection({
    host: config.db.host,
    port: config.db.port,
    user: config.db.user,
    password: config.db.password,
    database: config.db.database,
    multipleStatements: true,
    charset: 'utf8mb4_unicode_ci',
  });

  try {
    await conn.query(sql);
    console.log(`[migrate] Applied ${path.basename(file)} to "${config.db.database}".`);
  } finally {
    await conn.end();
  }
}

main().catch((err) => {
  console.error('[migrate] Failed:', err.message);
  process.exit(1);
});
