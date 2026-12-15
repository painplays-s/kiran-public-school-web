import express from 'express';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { query, one } from '../db.js';
import { formatNoticeDate } from '../lib/format.js';

const router = express.Router();

const CLASS_OPTIONS = [
  'Nursery', 'LKG', 'UKG',
  'Class I', 'Class II', 'Class III', 'Class IV', 'Class V',
  'Class VI', 'Class VII', 'Class VIII', 'Class IX', 'Class XI',
];

const enquiryLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many enquiries submitted. Please try again later.' },
});

const enquirySchema = z.object({
  student_name: z.string().trim().min(2, 'Student name is too short.').max(160),
  father_name: z.string().trim().min(2, "Father's name is too short.").max(160),
  mother_name: z.string().trim().min(2, "Mother's name is too short.").max(160),
  email: z.string().trim().email('Enter a valid email address.').max(190),
  contact_no: z.string().trim().regex(/^\d{10}$/, 'Contact number must be exactly 10 digits.'),
  admission_class: z.enum(CLASS_OPTIONS, { message: 'Select a valid class.' }),
  present_address: z.string().trim().min(5, 'Address is too short.').max(500),
  previous_school: z.string().trim().max(500).optional().default(''),
  // honeypot — must stay empty
  website: z.string().max(0).optional().default(''),
});

function mapSchool(row) {
  return {
    name: row.name,
    shortName: row.short_name,
    tagline: row.tagline,
    affiliation: row.affiliation,
    established: row.established,
    domain: row.domain,
    phone: row.phone,
    altPhone: row.alt_phone,
    email: row.email,
    address: row.address,
    officeHours: row.office_hours,
    academicYear: row.academic_year,
    logoUrl: row.logo_url || '',
    admissionBannerEnabled: row.admission_banner_enabled === 1 || row.admission_banner_enabled === true,
    admissionBannerText: row.admission_banner_text || '',
    facebookUrl: row.facebook_url || '',
    instagramUrl: row.instagram_url || '',
    whatsappUrl: row.whatsapp_url || '',
  };
}

router.get('/health', (_req, res) => res.json({ ok: true }));

router.get('/bootstrap', async (_req, res, next) => {
  res.set('Cache-Control', 'no-store, private');
  try {
    const [
      schoolRow,
      seoRows,
      principalRow,
      pillarRows,
      statRows,
      noticeRows,
      noticeCategoryRows,
      galleryCategoryRows,
      galleryRows,
      facultyRows,
      topperRows,
      stepRows,
      feeRows,
    ] = await Promise.all([
      one('SELECT * FROM school_info WHERE id = 1'),
      query('SELECT route, title, description, keywords, og_type, robots FROM seo_pages ORDER BY route ASC'),
      one('SELECT * FROM principal_message WHERE id = 1'),
      query('SELECT icon, title, description FROM campus_pillars WHERE is_active = 1 ORDER BY display_order ASC, id ASC'),
      query('SELECT value, label FROM home_stats WHERE is_active = 1 ORDER BY display_order ASC, id ASC'),
      query('SELECT * FROM notices WHERE is_active = 1 ORDER BY is_pinned DESC, notice_date DESC, id DESC'),
      query('SELECT name FROM notice_categories WHERE is_active = 1 ORDER BY display_order ASC, id ASC'),
      query('SELECT name FROM gallery_categories WHERE is_active = 1 ORDER BY display_order ASC, id ASC'),
      query('SELECT * FROM gallery_items WHERE is_active = 1 ORDER BY display_order ASC, id ASC'),
      query('SELECT * FROM faculty_members WHERE is_active = 1 ORDER BY display_order ASC, id ASC'),
      query('SELECT * FROM hslc_toppers WHERE is_active = 1 ORDER BY display_order ASC, id ASC'),
      query('SELECT * FROM admission_steps WHERE is_active = 1 ORDER BY display_order ASC, id ASC'),
      query('SELECT * FROM fee_structure WHERE is_active = 1 ORDER BY display_order ASC, id ASC'),
    ]);

    const seo = {};
    for (const row of seoRows) {
      seo[row.route] = {
        title: row.title,
        description: row.description || '',
        keywords: row.keywords || '',
        ogType: row.og_type || 'website',
        robots: row.robots || 'index, follow',
      };
    }

    res.json({
      schoolInfo: schoolRow ? mapSchool(schoolRow) : null,
      seo,
      principal: principalRow
        ? {
            quote: principalRow.quote || '',
            response: principalRow.response || '',
            name: principalRow.name || '',
            credential: principalRow.credential || '',
            image: principalRow.image || '',
          }
        : null,
      campusPillars: pillarRows.map((r) => ({ icon: r.icon, title: r.title, desc: r.description || '' })),
      homeStats: statRows.map((r) => ({ value: r.value, label: r.label })),
      notices: noticeRows.map((r) => ({
        id: r.notice_code,
        dbId: r.id,
        title: r.title,
        category: r.category,
        date: formatNoticeDate(r.notice_date),
        isNew: !!r.is_new,
        isPinned: !!r.is_pinned,
        summary: r.summary || '',
        body: r.body || '',
        attachmentUrl: r.attachment_url || null,
      })),
      noticeCategories: noticeCategoryRows.map((r) => r.name),
      galleryCategories: galleryCategoryRows.map((r) => r.name),
      galleryItems: galleryRows.map((r) => ({
        id: r.id,
        title: r.title,
        category: r.category,
        caption: r.caption || '',
        image: r.image_url,
        tag: r.tag,
      })),
      facultyMembers: facultyRows.map((r) => ({
        id: r.id,
        name: r.name,
        designation: r.designation,
        department: r.department,
        image: r.image_url,
        note: r.note || '',
      })),
      hslcToppers: topperRows.map((r) => ({
        id: r.id,
        rank: r.rank_no,
        name: r.name,
        className: r.class_name,
        percentage: r.percentage,
        year: r.year,
        image: r.image_url,
      })),
      admissionSteps: stepRows.map((r) => ({ step: r.step_no, title: r.title, desc: r.description || '' })),
      feeStructure: feeRows.map((r) => ({
        grade: r.grade,
        registration: r.registration,
        admissionFee: r.admission_fee,
        quarterlyTuition: r.quarterly_tuition,
        annualCharges: r.annual_charges,
      })),
      admissionClasses: CLASS_OPTIONS,
      generatedAt: new Date().toISOString(),
    });
  } catch (err) {
    next(err);
  }
});

router.get('/classes', (_req, res) => res.json({ classes: CLASS_OPTIONS }));

router.post('/enquiries', enquiryLimiter, async (req, res) => {
  const parsed = enquirySchema.safeParse(req.body || {});
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return res.status(400).json({ error: first?.message || 'Invalid enquiry details.' });
  }

  const data = parsed.data;

  // Honeypot triggered — silently accept to avoid tipping off bots.
  if (data.website) {
    return res.status(201).json({ ok: true });
  }

  try {
    await query(
      `INSERT INTO admission_enquiries
        (student_name, father_name, mother_name, email, contact_no, admission_class, present_address, previous_school, source_ip)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        data.student_name,
        data.father_name,
        data.mother_name,
        data.email,
        data.contact_no,
        data.admission_class,
        data.present_address,
        data.previous_school || '',
        req.ip || null,
      ],
    );
    return res.status(201).json({ ok: true });
  } catch (err) {
    console.error('[enquiry]', err);
    return res.status(500).json({ error: 'Could not submit enquiry. Please try again.' });
  }
});

export { CLASS_OPTIONS };
export default router;
