import { one, query } from '../db.js';
import { toBoolean } from '../lib/format.js';

const SETTINGS = {
  school: {
    table: 'school_info',
    booleans: ['admission_banner_enabled'],
    columns: [
      'name', 'short_name', 'tagline', 'affiliation', 'established', 'domain',
      'phone', 'alt_phone', 'email', 'address', 'office_hours', 'academic_year',
      'logo_url', 'admission_banner_enabled', 'admission_banner_text',
      'facebook_url', 'instagram_url', 'whatsapp_url',
    ],
  },
  principal: {
    table: 'principal_message',
    booleans: [],
    columns: ['quote', 'response', 'name', 'credential', 'image'],
  },
};

export function getSettingsConfig(key) {
  return SETTINGS[key] || null;
}

export async function readSettings(key) {
  const settings = getSettingsConfig(key);
  if (!settings) return null;
  return (await one(`SELECT * FROM \`${settings.table}\` WHERE id = 1`)) || {};
}

export async function writeSettings(key, body = {}) {
  const settings = getSettingsConfig(key);
  if (!settings) return null;

  const payload = {};
  for (const column of settings.columns) {
    if (!Object.prototype.hasOwnProperty.call(body, column)) continue;
    const value = body[column];
    if (settings.booleans.includes(column)) {
      payload[column] = toBoolean(value, true) ? 1 : 0;
    } else {
      payload[column] = value === null || value === undefined ? '' : String(value);
    }
  }
  if (!Object.keys(payload).length) {
    const err = new Error('No fields supplied.');
    err.status = 400;
    throw err;
  }

  const existing = await one(`SELECT id FROM \`${settings.table}\` WHERE id = 1`);
  if (existing) {
    const keys = Object.keys(payload);
    const setSql = keys.map((k) => `\`${k}\` = ?`).join(', ');
    await query(`UPDATE \`${settings.table}\` SET ${setSql} WHERE id = 1`, keys.map((k) => payload[k]));
  } else {
    const keys = ['id', ...Object.keys(payload)];
    const placeholders = keys.map(() => '?').join(', ');
    await query(
      `INSERT INTO \`${settings.table}\` (${keys.map((k) => `\`${k}\``).join(', ')}) VALUES (${placeholders})`,
      [1, ...Object.values(payload)],
    );
  }

  // For boolean fields not provided, preserve existing/default; no-op here.
  return readSettings(key);
}

