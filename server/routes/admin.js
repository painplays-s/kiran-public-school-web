import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { query, one } from '../db.js';
import { createCrudRouter } from '../lib/crud.js';
import { resources } from '../lib/resources.js';
import { requireAuth, originGuard } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import { config } from '../config.js';

const router = express.Router();

router.use(requireAuth);
router.use(originGuard);

const SETTINGS = {
  school: {
    table: 'school_info',
    columns: [
      'name', 'short_name', 'tagline', 'affiliation', 'established', 'domain',
      'phone', 'alt_phone', 'email', 'address', 'office_hours', 'academic_year',
    ],
  },
  principal: {
    table: 'principal_message',
    columns: ['quote', 'response', 'name', 'credential', 'image'],
  },
};

router.get('/stats', async (_req, res, next) => {
  try {
    const [notices, gallery, faculty, toppers, steps, enquiries, newEnquiries, recentEnquiries, recentNotices] =
      await Promise.all([
        one('SELECT COUNT(*) AS c FROM notices'),
        one('SELECT COUNT(*) AS c FROM gallery_items'),
        one('SELECT COUNT(*) AS c FROM faculty_members'),
        one('SELECT COUNT(*) AS c FROM hslc_toppers'),
        one('SELECT COUNT(*) AS c FROM admission_steps'),
        one('SELECT COUNT(*) AS c FROM admission_enquiries'),
        one("SELECT COUNT(*) AS c FROM admission_enquiries WHERE status = 'new'"),
        query('SELECT id, student_name, admission_class, contact_no, status, created_at FROM admission_enquiries ORDER BY created_at DESC LIMIT 5'),
        query('SELECT id, notice_code, title, notice_date, is_new FROM notices ORDER BY created_at DESC LIMIT 5'),
      ]);

    res.json({
      counts: {
        notices: Number(notices.c),
        gallery: Number(gallery.c),
        faculty: Number(faculty.c),
        toppers: Number(toppers.c),
        steps: Number(steps.c),
        enquiries: Number(enquiries.c),
        newEnquiries: Number(newEnquiries.c),
      },
      recentEnquiries,
      recentNotices,
    });
  } catch (err) {
    next(err);
  }
});

router.get('/settings/:key', async (req, res, next) => {
  try {
    const settings = SETTINGS[req.params.key];
    if (!settings) return res.status(404).json({ error: 'Unknown settings group.' });
    const row = await one(`SELECT * FROM \`${settings.table}\` WHERE id = 1`);
    return res.json({ data: row || {} });
  } catch (err) {
    return next(err);
  }
});

router.put('/settings/:key', async (req, res, next) => {
  try {
    const settings = SETTINGS[req.params.key];
    if (!settings) return res.status(404).json({ error: 'Unknown settings group.' });

    const payload = {};
    for (const column of settings.columns) {
      if (Object.prototype.hasOwnProperty.call(req.body || {}, column)) {
        const value = req.body[column];
        payload[column] = value === null || value === undefined ? '' : String(value);
      }
    }
    if (!Object.keys(payload).length) {
      return res.status(400).json({ error: 'No fields supplied.' });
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

    const row = await one(`SELECT * FROM \`${settings.table}\` WHERE id = 1`);
    return res.json({ data: row });
  } catch (err) {
    return next(err);
  }
});

router.get('/media', async (req, res, next) => {
  try {
    const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
    const pageSize = Math.min(200, Math.max(1, Number.parseInt(req.query.pageSize, 10) || 60));
    const search = String(req.query.search || '').trim();
    const whereSql = search ? 'WHERE filename LIKE ? OR alt_text LIKE ?' : '';
    const params = search ? [`%${search}%`, `%${search}%`] : [];

    const totalRow = await one(`SELECT COUNT(*) AS total FROM media_assets ${whereSql}`, params);
    const rows = await query(
      `SELECT * FROM media_assets ${whereSql} ORDER BY created_at DESC, id DESC LIMIT ${pageSize} OFFSET ${(page - 1) * pageSize}`,
      params,
    );
    res.json({ data: rows, total: Number(totalRow.total), page, pageSize });
  } catch (err) {
    next(err);
  }
});

router.post('/upload', (req, res, next) => {
  upload.single('file')(req, res, async (err) => {
    if (err) {
      return res.status(400).json({ error: err.message || 'Upload failed.' });
    }
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded.' });
    }
    try {
      const altText = String(req.body?.alt_text || '').trim().slice(0, 255);
      const url = `/uploads/${req.file.filename}`;
      const result = await query(
        `INSERT INTO media_assets (filename, url, mime, size_bytes, alt_text) VALUES (?, ?, ?, ?, ?)`,
        [req.file.filename, url, req.file.mimetype, req.file.size, altText],
      );
      const row = await one('SELECT * FROM media_assets WHERE id = ?', [result.insertId]);
      return res.status(201).json({ data: row, url });
    } catch (e) {
      return next(e);
    }
  });
});

router.patch('/media/:id', async (req, res, next) => {
  try {
    const id = Number.parseInt(req.params.id, 10);
    if (!Number.isFinite(id)) return res.status(400).json({ error: 'Invalid id.' });
    const altText = String(req.body?.alt_text ?? '').trim().slice(0, 255);
    await query('UPDATE media_assets SET alt_text = ? WHERE id = ?', [altText, id]);
    const row = await one('SELECT * FROM media_assets WHERE id = ?', [id]);
    if (!row) return res.status(404).json({ error: 'Not found.' });
    return res.json({ data: row });
  } catch (err) {
    return next(err);
  }
});

router.delete('/media/:id', async (req, res, next) => {
  try {
    const id = Number.parseInt(req.params.id, 10);
    if (!Number.isFinite(id)) return res.status(400).json({ error: 'Invalid id.' });
    const row = await one('SELECT * FROM media_assets WHERE id = ?', [id]);
    if (!row) return res.status(404).json({ error: 'Not found.' });

    await query('DELETE FROM media_assets WHERE id = ?', [id]);

    if (typeof row.url === 'string' && row.url.startsWith('/uploads/')) {
      const filename = path.basename(row.url);
      const filePath = path.join(config.uploadDir, filename);
      fs.promises.unlink(filePath).catch(() => {});
    }

    return res.json({ ok: true });
  } catch (err) {
    return next(err);
  }
});

for (const [key, resource] of Object.entries(resources)) {
  router.use(`/${key}`, createCrudRouter(resource));
}

export default router;
