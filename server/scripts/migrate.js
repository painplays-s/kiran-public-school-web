import fs from 'node:fs';
import path from 'node:path';
import mysql from 'mysql2/promise';
import { config } from '../config.js';

const initFile = path.join(config.sqlDir, '001_init.sql');

function stripBom(text) {
  return text.charCodeAt(0) === 0xfeff ? text.slice(1) : text;
}

async function ensureColumn(conn, table, column, definition) {
  const [rows] = await conn.query(
    `SELECT COUNT(*) AS c
       FROM INFORMATION_SCHEMA.COLUMNS
      WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ? AND COLUMN_NAME = ?`,
    [config.db.database, table, column],
  );
  const exists = Number(rows[0]?.c || 0) > 0;
  if (exists) return false;
  await conn.query(`ALTER TABLE \`${table}\` ADD COLUMN \`${column}\` ${definition}`);
  console.log(`[migrate] Added ${table}.${column}`);
  return true;
}

async function main() {
  if (!config.db.database) {
    console.error('Missing DB_NAME / DB_USER / DB_PASSWORD. Configure .env first.');
    process.exit(1);
  }

  const sql = stripBom(fs.readFileSync(initFile, 'utf8'));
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
    console.log(`[migrate] Applied ${path.basename(initFile)} to "${config.db.database}".`);

    // Idempotent upgrades for existing installs.
    await ensureColumn(conn, 'school_info', 'logo_url', "VARCHAR(500) NOT NULL DEFAULT ''");
    await ensureColumn(conn, 'school_info', 'admission_banner_enabled', 'TINYINT(1) NOT NULL DEFAULT 1');
    await ensureColumn(
      conn,
      'school_info',
      'admission_banner_text',
      "VARCHAR(160) NOT NULL DEFAULT 'Admissions Open 2026?27'",
    );
    await ensureColumn(conn, 'school_info', 'facebook_url', "VARCHAR(500) NOT NULL DEFAULT ''");
    await ensureColumn(conn, 'school_info', 'instagram_url', "VARCHAR(500) NOT NULL DEFAULT ''");
    await ensureColumn(conn, 'school_info', 'whatsapp_url', "VARCHAR(500) NOT NULL DEFAULT ''");

    console.log('[migrate] Schema is up to date.');
  } finally {
    await conn.end();
  }
}

main().catch((err) => {
  console.error('[migrate] Failed:', err.message);
  process.exit(1);
});
