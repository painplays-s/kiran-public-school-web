import { query, one, pool } from '../db.js';
import { config } from '../config.js';

const SCHOOL_INFO = {
  id: 1,
  name: 'Kiran Public School',
  short_name: 'Kiran Public School',
  tagline: 'Nurturing Curious Minds, Building Principled Leaders',
  affiliation: 'A Co-Educational Senior Secondary School',
  established: '1998',
  domain: 'https://www.kpsmirza.in',
  phone: 'Available on request',
  alt_phone: 'Admissions office',
  email: 'Contact through the school office',
  address: 'Campus address available on request',
  office_hours: 'School working hours',
  academic_year: '2026–27',
  logo_url: '',
  admission_banner_enabled: 1,
  admission_banner_text: 'Admissions Open 2026–27',
  facebook_url: '',
  instagram_url: '',
  whatsapp_url: '',
};

const PRINCIPAL = {
  id: 1,
  quote: 'At Kiran Public School, we believe every child carries unique intellectual and creative potential. Our NEP 2020-aligned pedagogy blends conceptual clarity with experiential laboratory work, arts, and sportsmanship.',
  response: 'We partner closely with parents to ensure every student graduates not only with strong board results, but with empathy, resilience, and leadership readiness.',
  name: 'Dr. Ananya Sharma, Ph.D., M.Ed.',
  credential: "Principal - National Teachers' Awardee",
  image: '/images/principal-placeholder.svg',
};

const SEO_PAGES = [
  { route: '/', title: 'Kiran Public School | Senior Secondary School', description: 'Kiran Public School offers holistic education from Pre-Primary to Class XII with modern STEM labs, smart classrooms, and Admissions Open for 2026–27.', keywords: 'best school, admissions 2026–27, Kiran Public School', og_type: 'website', robots: 'index, follow' },
  { route: '/about', title: 'About Us | Heritage, Vision & Leadership | Kiran Public School', description: "Discover Kiran Public School's 28-year legacy of academic excellence, Principal's message, vision & mission, and experienced faculty.", keywords: 'about Kiran Public School, principal message, school vision mission, school faculty', og_type: 'article', robots: 'index, follow' },
  { route: '/academics', title: 'Academics & Campus Facilities | Kiran Public School', description: 'Explore our NEP-aligned curriculum from Foundational Years to Senior Secondary (Science, Commerce, Humanities), STEM labs, digital library, and sports complex.', keywords: 'school curriculum, science labs, smart classrooms, school library, school sports', og_type: 'article', robots: 'index, follow' },
  { route: '/admissions', title: 'Admissions 2026–27 | Fee Structure & Campus Visit | Kiran Public School', description: 'Apply for Academic Session 2026–27. View transparent fee structure, age eligibility criteria, admission timeline, and call the school office to book a campus visit.', keywords: 'school admission 2026–27, school fee structure, admission form online', og_type: 'website', robots: 'index, follow' },
  { route: '/notices', title: 'Notices, Circulars & Exam Schedules | Kiran Public School', description: 'Official school circulars, examination timetables, holiday announcements, and parent notifications for Academic Session 2026–27.', keywords: 'school notices, exam date sheet, school circulars, holiday list', og_type: 'website', robots: 'index, follow' },
  { route: '/gallery', title: 'Campus Gallery & Student Life | Kiran Public School', description: 'Take a visual tour of our learning spaces, robotics and science labs, sports activities, and cultural celebrations.', keywords: 'school campus showcase, learning spaces, student life, school infrastructure', og_type: 'website', robots: 'index, follow' },
  { route: '/contact', title: 'Contact Us & Campus Location | Kiran Public School', description: 'Reach the Kiran Public School admissions office, request campus directions, and check office hours.', keywords: 'contact Kiran Public School, school office, campus directions', og_type: 'website', robots: 'index, follow' },
  { route: '/404', title: '404 | Page Not Found | Kiran Public School', description: "The requested page could not be found on Kiran Public School's portal.", keywords: '404 error, page not found', og_type: 'website', robots: 'noindex, follow' },
];

const CAMPUS_PILLARS = [
  { icon: 'FlaskConical', title: 'STEM & Robotics Labs', description: 'Dedicated Physics, Chemistry, Biology, AI & Robotics labs fostering hands-on inquiry.' },
  { icon: 'Monitor', title: 'Smart Digital Classrooms', description: 'Interactive audio-visual boards and ergonomic seating across every academic wing.' },
  { icon: 'Trophy', title: 'Sports & Athletics Arena', description: 'Professional coaching in football, basketball, athletics, badminton, and yoga.' },
  { icon: 'ShieldCheck', title: 'Safe & GPS-Enabled Campus', description: '24/7 CCTV surveillance, infirmary care, and GPS-tracked transport fleet.' },
];

const HOME_STATS = [
  { value: '28+ Yrs', label: 'Educational Legacy' },
  { value: '100%', label: 'Board Pass Rate' },
  { value: '1 : 22', label: 'Teacher-Student Ratio' },
];

const NOTICE_CATEGORIES = [
  { name: 'Admissions', slug: 'admissions' },
  { name: 'Exams', slug: 'exams' },
  { name: 'Events', slug: 'events' },
  { name: 'Holidays', slug: 'holidays' },
];

const NOTICES = [
  {
    notice_code: 'CIR-2026-042',
    title: 'Admissions Open for Academic Session 2026–27 (Nursery to Class IX & XI)',
    category: 'Admissions',
    notice_date: '2026-12-01',
    is_new: 1,
    is_pinned: 1,
    summary: 'Online registration forms and campus interaction slots are now open for the upcoming academic session. Early registration closes January 20, 2027.',
    body: 'Parents seeking admission for their wards in Nursery through Class IX and Class XI (Science, Commerce & Humanities streams) for the Academic Session 2026–27 may call the school office to book a campus visit and collect the admission details. Campus tours are conducted Monday to Saturday between 9:30 AM and 1:30 PM with prior appointment.',
  },
  {
    notice_code: 'CIR-2026-039',
    title: 'Pre-Board Examination Date Sheet & Guidelines for Classes X & XII',
    category: 'Exams',
    notice_date: '2026-11-25',
    is_new: 1,
    is_pinned: 0,
    summary: 'Comprehensive schedule and standard examination pattern instructions for the First Pre-Board Assessment commencing December 14, 2026.',
    body: 'The First Pre-Board Examinations for Classes X and XII will commence from Monday, December 14, 2026. Reporting time at the examination hall is 8:30 AM sharp. Students must carry their school identity cards and transparent stationery pouches. Practical assessments will follow immediately after theory papers.',
  },
  {
    notice_code: 'CIR-2026-035',
    title: "Annual Inter-House Science, Robotics & Art Exhibition 'INNOVATE 2026'",
    category: 'Events',
    notice_date: '2026-11-18',
    is_new: 0,
    is_pinned: 0,
    summary: 'Parents are cordially invited to witness student working models in sustainable energy, AI robotics, and fine arts on December 19.',
    body: "Kiran Public School is proud to host 'INNOVATE 2026' on Saturday, December 19, 2026, from 10:00 AM to 2:30 PM in the Indoor Auditorium & STEM Block. Students from Classes IV to XI will showcase over 85 working prototypes and visual art installations.",
  },
  {
    notice_code: 'CIR-2026-031',
    title: 'Winter Vacation Schedule & Office Timings Notification',
    category: 'Holidays',
    notice_date: '2026-11-12',
    is_new: 0,
    is_pinned: 0,
    summary: 'School will remain closed for Winter Break from December 24, 2026 to January 04, 2027. Classes resume January 05, 2027.',
    body: 'Please be informed that the Winter Vacation for all classes (Nursery to Class XII) will be observed from Thursday, December 24, 2026, to Monday, January 04, 2027. Regular classes will resume on Tuesday, January 05, 2027. The Administrative & Admissions Office will remain functional on working days from 9:30 AM to 2:00 PM.',
  },
  {
    notice_code: 'CIR-2026-027',
    title: 'Scholarship Merit Test (KSAT) Registration for Class XI Aspirants',
    category: 'Admissions',
    notice_date: '2026-11-04',
    is_new: 0,
    is_pinned: 0,
    summary: 'Up to 75% tuition fee waiver for meritorious students appearing in the Kiran Scholastic Aptitude Test.',
    body: 'Students currently enrolled in Class X across recognized boards are eligible to register for the Kiran Scholastic Aptitude Test (KSAT). Top rankers receive merit scholarships ranging from 25% to 75% on annual tuition fees for Class XI.',
  },
];

const GALLERY_CATEGORIES = [
  { name: 'Campus', slug: 'campus' },
  { name: 'Labs', slug: 'labs' },
  { name: 'Sports', slug: 'sports' },
  { name: 'Cultural Events', slug: 'cultural-events' },
];

const GALLERY_ITEMS = [
  { title: 'Main Academic Block & Central Courtyard', category: 'Campus', caption: 'Eco-friendly, sunlit 4-acre green campus with smart-enabled classrooms and amphitheatre.', image_url: '/images/gallery-campus.svg', tag: 'Infrastructure' },
  { title: 'Atal Tinkering & Robotics Innovation Lab', category: 'Labs', caption: 'Equipped with 3D printers, Arduino/Raspberry Pi kits, IoT sensors, and prototyping benches.', image_url: '/images/gallery-lab.svg', tag: 'STEM & Robotics' },
  { title: 'Senior Secondary Chemistry & Physics Labs', category: 'Labs', caption: 'Modern, standards-compliant laboratories with individual workstations and safety fume hoods.', image_url: '/images/gallery-lab.svg', tag: 'Pure Sciences' },
  { title: '400m Athletics Track & Football Arena', category: 'Sports', caption: 'FIFA-standard turf ground, synthetic basketball courts, and dedicated cricket practice nets.', image_url: '/images/gallery-sports.svg', tag: 'Athletics' },
  { title: 'Annual Cultural Symphony & Convocation', category: 'Cultural Events', caption: '750-seater acoustically engineered auditorium hosting theatre, classical music, and debates.', image_url: '/images/gallery-cultural.svg', tag: 'Performing Arts' },
  { title: 'Digital Knowledge Resource Library', category: 'Campus', caption: 'Over 18,000 physical volumes, periodicals, and e-journal reading terminals for senior scholars.', image_url: '/images/gallery-campus.svg', tag: 'Learning Hub' },
];

const FACULTY_MEMBERS = [
  { name: 'Dr. Ananya Sharma', designation: 'Principal', department: 'Administration & Academic Leadership', image_url: '/images/faculty/placeholder.svg', note: 'Leads the school with a focus on academic excellence, discipline, and student well-being.' },
  { name: 'Mr. Rajiv Kumar', designation: 'Vice Principal', department: 'Science & Senior Secondary', image_url: '/images/faculty/placeholder.svg', note: 'Guides senior students in STEM subjects and supports academic planning.' },
  { name: 'Ms. Priya Das', designation: 'Senior Faculty', department: 'Mathematics', image_url: '/images/faculty/placeholder.svg', note: 'Specializes in conceptual mathematics and board exam preparation.' },
  { name: 'Mr. Amit Bora', designation: 'Faculty', department: 'English & Communication', image_url: '/images/faculty/placeholder.svg', note: 'Focuses on language skills, literature, and confident communication.' },
  { name: 'Ms. Sunita Devi', designation: 'Faculty', department: 'Social Science', image_url: '/images/faculty/placeholder.svg', note: 'Encourages civic awareness and critical thinking through interactive learning.' },
  { name: 'Mr. Neeraj Singh', designation: 'Faculty', department: 'Sports & Physical Education', image_url: '/images/faculty/placeholder.svg', note: 'Promotes fitness, teamwork, and sportsmanship across all classes.' },
];

const HSLC_TOPPERS = [
  { rank_no: 1, name: 'Student Name', class_name: 'Class X', percentage: '00.0%', year: '2026', image_url: '/images/toppers/placeholder.svg' },
  { rank_no: 2, name: 'Student Name', class_name: 'Class X', percentage: '00.0%', year: '2026', image_url: '/images/toppers/placeholder.svg' },
  { rank_no: 3, name: 'Student Name', class_name: 'Class X', percentage: '00.0%', year: '2026', image_url: '/images/toppers/placeholder.svg' },
];

const ADMISSION_STEPS = [
  { step_no: '01', title: 'Book an Appointment', description: 'Call the school office to book an appointment for a campus visit.' },
  { step_no: '02', title: 'Campus Visit & Interaction', description: 'Meet our counselor, tour the labs, and complete informal interaction.' },
  { step_no: '03', title: 'Document Verification', description: 'Submit Birth Certificate, previous Report Card, and Transfer Certificate.' },
  { step_no: '04', title: 'Fee Confirmation', description: 'Complete admission fee payment to confirm enrollment for 2026–27.' },
];

const FEE_STRUCTURE = [
  { grade: 'Pre-Primary (Nursery, LKG, UKG)', registration: '₹1,000', admission_fee: '₹12,000', quarterly_tuition: '₹8,400', annual_charges: '₹4,500' },
  { grade: 'Primary Wing (Classes I – V)', registration: '₹1,000', admission_fee: '₹15,000', quarterly_tuition: '₹9,600', annual_charges: '₹5,500' },
  { grade: 'Middle School (Classes VI – VIII)', registration: '₹1,000', admission_fee: '₹16,500', quarterly_tuition: '₹10,800', annual_charges: '₹6,200' },
  { grade: 'Secondary (Classes IX – X)', registration: '₹1,200', admission_fee: '₹18,000', quarterly_tuition: '₹12,200', annual_charges: '₹7,000' },
  { grade: 'Senior Secondary (Classes XI – XII)', registration: '₹1,200', admission_fee: '₹20,000', quarterly_tuition: '₹13,800', annual_charges: '₹7,800' },
];

function buildInsert(table, obj) {
  const keys = Object.keys(obj);
  const placeholders = keys.map(() => '?').join(', ');
  const values = keys.map((k) => obj[k]);
  return { sql: `INSERT INTO ${table} (${keys.join(', ')}) VALUES (${placeholders})`, values };
}

async function isEmpty(table) {
  const row = await one(`SELECT COUNT(*) AS c FROM ${table}`);
  return Number(row.c) === 0;
}

async function seedTable(table, rows) {
  if (!(await isEmpty(table))) {
    console.log(`[seed] ${table}: already has data — skipped.`);
    return;
  }
  for (const row of rows) {
    const { sql, values } = buildInsert(table, row);
    await query(sql, values);
  }
  console.log(`[seed] ${table}: inserted ${rows.length} row(s).`);
}

async function seedOrdered(table, rows) {
  if (!(await isEmpty(table))) {
    console.log(`[seed] ${table}: already has data — skipped.`);
    return;
  }
  let idx = 0;
  for (const row of rows) {
    const record = { ...row, display_order: idx++ };
    const { sql, values } = buildInsert(table, record);
    await query(sql, values);
  }
  console.log(`[seed] ${table}: inserted ${rows.length} row(s).`);
}

async function seedSingleton(table, obj) {
  const keys = Object.keys(obj);
  const placeholders = keys.map(() => '?').join(', ');
  const updates = keys.filter((k) => k !== 'id').map((k) => `${k} = VALUES(${k})`).join(', ');
  const sql = `INSERT INTO ${table} (${keys.join(', ')}) VALUES (${placeholders}) ON DUPLICATE KEY UPDATE ${updates}`;
  await query(sql, keys.map((k) => obj[k]));
  console.log(`[seed] ${table}: upserted singleton row.`);
}

async function main() {
  if (!config.db.database) {
    console.error('Missing database configuration. Configure .env first.');
    process.exit(1);
  }

  await seedSingleton('school_info', SCHOOL_INFO);
  await seedSingleton('principal_message', PRINCIPAL);

  await seedTable('seo_pages', SEO_PAGES);
  await seedOrdered('campus_pillars', CAMPUS_PILLARS);
  await seedOrdered('home_stats', HOME_STATS);
  await seedOrdered('notice_categories', NOTICE_CATEGORIES);
  await seedTable('notices', NOTICES);
  await seedOrdered('gallery_categories', GALLERY_CATEGORIES);
  await seedOrdered('gallery_items', GALLERY_ITEMS);
  await seedOrdered('faculty_members', FACULTY_MEMBERS);
  await seedOrdered('hslc_toppers', HSLC_TOPPERS);
  await seedOrdered('admission_steps', ADMISSION_STEPS);
  await seedOrdered('fee_structure', FEE_STRUCTURE);

  console.log('[seed] Done.');
  await pool.end();
}

main().catch(async (err) => {
  console.error('[seed] Failed:', err.message);
  try {
    await pool.end();
  } catch {
    /* ignore */
  }
  process.exit(1);
});
