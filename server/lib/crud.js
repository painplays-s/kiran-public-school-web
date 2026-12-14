import express from 'express';
import { query, one, pool } from '../db.js';

function toInt(value, fallback = 0) {
  const n = Number.parseInt(value, 10);
  return Number.isFinite(n) ? n : fallback;
}

function normalizeValue(resource, column, raw) {
  if ((resource.booleans || []).includes(column)) {
    return raw === true || raw === 1 || raw === '1' || raw === 'true' ? 1 : 0;
  }
  if ((resource.numbers || []).includes(column)) {
    if (raw === '' || raw === null || raw === undefined) return null;
    const n = Number(raw);
    return Number.isFinite(n) ? Math.trunc(n) : null;
  }
  if (column.endsWith('_date')) {
    if (raw === '' || raw === null || raw === undefined) return null;
    return String(raw).slice(0, 10);
  }
  if (raw === null || raw === undefined) return null;
  return String(raw).trim();
}

function collectPayload(resource, body) {
  const payload = {};
  for (const column of resource.columns) {
    if (Object.prototype.hasOwnProperty.call(body, column)) {
      payload[column] = normalizeValue(resource, column, body[column]);
    }
  }
  return payload;
}

function assertRequired(resource, payload, { partial = false } = {}) {
  const missing = [];
  for (const column of resource.required || []) {
    const present = Object.prototype.hasOwnProperty.call(payload, column);
    if (partial && !present) continue;
    const value = payload[column];
    if (!present || value === null || value === undefined || String(value).trim() === '') {
      missing.push(column);
    }
  }
  return missing;
}

function buildWhere(resource, queryParams) {
  const where = [];
  const params = [];

  const search = String(queryParams.search || '').trim();
  if (search && (resource.searchColumns || []).length) {
    where.push('(' + resource.searchColumns.map((c) => `\`${c}\` LIKE ?`).join(' OR ') + ')');
    for (let i = 0; i < resource.searchColumns.length; i += 1) params.push(`%${search}%`);
  }

  for (const [key, def] of Object.entries(resource.filters || {})) {
    const raw = queryParams[key];
    if (raw === undefined || raw === null || raw === '' || raw === 'all') continue;
    const column = def.column || key;
    if (def.type === 'boolean') {
      where.push(`\`${column}\` = ?`);
      params.push(raw === 'true' || raw === '1' ? 1 : 0);
    } else if (def.type === 'number') {
      const n = toInt(raw, NaN);
      if (Number.isFinite(n)) {
        where.push(`\`${column}\` = ?`);
        params.push(n);
      }
    } else {
      where.push(`\`${column}\` = ?`);
      params.push(String(raw));
    }
  }

  return { whereSql: where.length ? `WHERE ${where.join(' AND ')}` : '', params };
}

function buildOrder(resource, sort, dir) {
  const allowed = resource.sortable || [];
  if (sort && allowed.includes(sort)) {
    const direction = String(dir).toLowerCase() === 'asc' ? 'ASC' : 'DESC';
    return `\`${sort}\` ${direction}, id DESC`;
  }
  return resource.defaultOrder || 'id DESC';
}

function csvEscape(value) {
  if (value === null || value === undefined) return '';
  const str = String(value);
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function handleError(err, res) {
  if (err && err.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({ error: 'A record with this unique value already exists.' });
  }
  console.error('[crud]', err);
  return res.status(500).json({ error: 'Internal server error.' });
}

export function createCrudRouter(resource) {
  const router = express.Router();
  const table = resource.table;
  const allowCreate = resource.allowCreate !== false;
  const allowDelete = resource.allowDelete !== false;

  router.get('/', async (req, res) => {
    try {
      const page = Math.max(1, toInt(req.query.page, 1));
      const pageSize = Math.min(200, Math.max(1, toInt(req.query.pageSize, 10)));
      const { whereSql, params } = buildWhere(resource, req.query);
      const orderSql = buildOrder(resource, req.query.sort, req.query.dir);

      const totalRow = await one(`SELECT COUNT(*) AS total FROM \`${table}\` ${whereSql}`, params);
      const total = Number(totalRow?.total || 0);
      const offset = (page - 1) * pageSize;
      const rows = await query(
        `SELECT * FROM \`${table}\` ${whereSql} ORDER BY ${orderSql} LIMIT ${pageSize} OFFSET ${offset}`,
        params,
      );

      res.json({ data: rows, total, page, pageSize });
    } catch (err) {
      handleError(err, res);
    }
  });

  router.get('/export', async (req, res) => {
    try {
      const { whereSql, params } = buildWhere(resource, req.query);
      const orderSql = buildOrder(resource, req.query.sort, req.query.dir);
      const rows = await query(
        `SELECT * FROM \`${table}\` ${whereSql} ORDER BY ${orderSql}`,
        params,
      );
      const header = rows.length ? Object.keys(rows[0]) : ['id', ...resource.columns];
      const lines = [header.join(',')];
      for (const row of rows) {
        lines.push(header.map((key) => csvEscape(row[key])).join(','));
      }
      res.setHeader('Content-Type', 'text/csv; charset=utf-8');
      res.setHeader('Content-Disposition', `attachment; filename="${table}.csv"`);
      res.send('\uFEFF' + lines.join('\r\n'));
    } catch (err) {
      handleError(err, res);
    }
  });

  if (resource.orderable) {
    router.patch('/reorder', async (req, res) => {
      try {
        const ids = Array.isArray(req.body?.ids) ? req.body.ids.map((v) => toInt(v, null)) : [];
        if (!ids.length || ids.some((id) => id === null)) {
          return res.status(400).json({ error: 'A non-empty array of valid ids is required.' });
        }
        const conn = await pool.getConnection();
        try {
          await conn.beginTransaction();
          for (let i = 0; i < ids.length; i += 1) {
            await conn.query(`UPDATE \`${table}\` SET display_order = ? WHERE id = ?`, [i, ids[i]]);
          }
          await conn.commit();
        } catch (err) {
          await conn.rollback();
          throw err;
        } finally {
          conn.release();
        }
        return res.json({ ok: true });
      } catch (err) {
        return handleError(err, res);
      }
    });

    router.patch('/move', async (req, res) => {
      try {
        const id = toInt(req.body?.id, null);
        const direction = req.body?.direction === 'up' ? 'up' : 'down';
        if (id === null) return res.status(400).json({ error: 'Valid id is required.' });

        const rows = await query(`SELECT id FROM \`${table}\` ORDER BY display_order ASC, id ASC`);
        const idx = rows.findIndex((r) => Number(r.id) === id);
        if (idx === -1) return res.status(404).json({ error: 'Record not found.' });
        const swapIdx = direction === 'up' ? idx - 1 : idx + 1;
        if (swapIdx < 0 || swapIdx >= rows.length) return res.json({ ok: true, moved: false });

        [rows[idx], rows[swapIdx]] = [rows[swapIdx], rows[idx]];

        const conn = await pool.getConnection();
        try {
          await conn.beginTransaction();
          for (let i = 0; i < rows.length; i += 1) {
            await conn.query(`UPDATE \`${table}\` SET display_order = ? WHERE id = ?`, [i, rows[i].id]);
          }
          await conn.commit();
        } catch (err) {
          await conn.rollback();
          throw err;
        } finally {
          conn.release();
        }
        return res.json({ ok: true, moved: true });
      } catch (err) {
        return handleError(err, res);
      }
    });
  }

  router.post('/bulk', async (req, res) => {
    try {
      const action = String(req.body?.action || '');
      const ids = Array.isArray(req.body?.ids) ? req.body.ids.map((v) => toInt(v, null)) : [];
      if (!ids.length || ids.some((id) => id === null)) {
        return res.status(400).json({ error: 'A non-empty array of valid ids is required.' });
      }
      const placeholders = ids.map(() => '?').join(', ');
      if (action === 'delete') {
        if (!allowDelete) return res.status(405).json({ error: 'Delete not allowed.' });
        const result = await query(`DELETE FROM \`${table}\` WHERE id IN (${placeholders})`, ids);
        return res.json({ ok: true, affected: result.affectedRows });
      }
      if (action === 'activate' || action === 'deactivate') {
        const value = action === 'activate' ? 1 : 0;
        const result = await query(
          `UPDATE \`${table}\` SET is_active = ? WHERE id IN (${placeholders})`,
          [value, ...ids],
        );
        return res.json({ ok: true, affected: result.affectedRows });
      }
      return res.status(400).json({ error: 'Unknown bulk action.' });
    } catch (err) {
      return handleError(err, res);
    }
  });

  router.get('/:id', async (req, res) => {
    try {
      const id = toInt(req.params.id, null);
      if (id === null) return res.status(400).json({ error: 'Invalid id.' });
      const row = await one(`SELECT * FROM \`${table}\` WHERE id = ?`, [id]);
      if (!row) return res.status(404).json({ error: 'Record not found.' });
      return res.json({ data: row });
    } catch (err) {
      return handleError(err, res);
    }
  });

  router.post('/', async (req, res) => {
    try {
      if (!allowCreate) return res.status(405).json({ error: 'Create not allowed for this resource.' });
      const payload = collectPayload(resource, req.body || {});
      const missing = assertRequired(resource, payload);
      if (missing.length) {
        return res.status(400).json({ error: `Missing required field(s): ${missing.join(', ')}` });
      }
      const keys = Object.keys(payload);
      if (!keys.length) return res.status(400).json({ error: 'No fields supplied.' });
      const placeholders = keys.map(() => '?').join(', ');
      const result = await query(
        `INSERT INTO \`${table}\` (${keys.map((k) => `\`${k}\``).join(', ')}) VALUES (${placeholders})`,
        keys.map((k) => payload[k]),
      );
      const row = await one(`SELECT * FROM \`${table}\` WHERE id = ?`, [result.insertId]);
      return res.status(201).json({ data: row });
    } catch (err) {
      return handleError(err, res);
    }
  });

  const update = async (req, res) => {
    try {
      const id = toInt(req.params.id, null);
      if (id === null) return res.status(400).json({ error: 'Invalid id.' });
      const payload = collectPayload(resource, req.body || {});
      const keys = Object.keys(payload);
      if (!keys.length) return res.status(400).json({ error: 'No fields supplied.' });
      const missing = assertRequired(resource, payload, { partial: true });
      if (missing.length) {
        return res.status(400).json({ error: `Missing required field(s): ${missing.join(', ')}` });
      }
      const setSql = keys.map((k) => `\`${k}\` = ?`).join(', ');
      const result = await query(
        `UPDATE \`${table}\` SET ${setSql} WHERE id = ?`,
        [...keys.map((k) => payload[k]), id],
      );
      const row = await one(`SELECT * FROM \`${table}\` WHERE id = ?`, [id]);
      if (!row) return res.status(404).json({ error: 'Record not found.' });
      return res.json({ data: row, affected: result.affectedRows });
    } catch (err) {
      return handleError(err, res);
    }
  };

  router.patch('/:id', update);
  router.put('/:id', update);

  router.delete('/:id', async (req, res) => {
    try {
      if (!allowDelete) return res.status(405).json({ error: 'Delete not allowed for this resource.' });
      const id = toInt(req.params.id, null);
      if (id === null) return res.status(400).json({ error: 'Invalid id.' });
      const result = await query(`DELETE FROM \`${table}\` WHERE id = ?`, [id]);
      if (!result.affectedRows) return res.status(404).json({ error: 'Record not found.' });
      return res.json({ ok: true });
    } catch (err) {
      return handleError(err, res);
    }
  });

  return router;
}

export default createCrudRouter;
