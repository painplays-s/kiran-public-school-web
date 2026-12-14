export interface NoticeItem {
  id: string;
  title: string;
  category: string;
  date: string;
  isNew: boolean;
  summary: string;
  body: string;
}

export const NOTICES_DATA: NoticeItem[] = [
  {
    id: "CIR-2026-042",
    title: "Admissions Open for Academic Session 2026–27 (Nursery to Class IX & XI)",
    category: "Admissions",
    date: "Dec 01, 2026",
    isNew: true,
    summary: "Online registration forms and campus interaction slots are now open for the upcoming academic session. Early registration closes January 20, 2027.",
    body: "Parents seeking admission for their wards in Nursery through Class IX and Class XI (Science, Commerce & Humanities streams) for the Academic Session 2026–27 may call the school office to book a campus visit and collect the admission details. Campus tours are conducted Monday to Saturday between 9:30 AM and 1:30 PM with prior appointment."
  },
  {
    id: "CIR-2026-039",
    title: "Pre-Board Examination Date Sheet & Guidelines for Classes X & XII",
    category: "Exams",
    date: "Nov 25, 2026",
    isNew: true,
    summary: "Comprehensive schedule and standard examination pattern instructions for the First Pre-Board Assessment commencing December 14, 2026.",
    body: "The First Pre-Board Examinations for Classes X and XII will commence from Monday, December 14, 2026. Reporting time at the examination hall is 8:30 AM sharp. Students must carry their school identity cards and transparent stationery pouches. Practical assessments will follow immediately after theory papers."
  },
  {
    id: "CIR-2026-035",
    title: "Annual Inter-House Science, Robotics & Art Exhibition 'INNOVATE 2026'",
    category: "Events",
    date: "Nov 18, 2026",
    isNew: false,
    summary: "Parents are cordially invited to witness student working models in sustainable energy, AI robotics, and fine arts on December 19.",
    body: "Kiran Public School is proud to host 'INNOVATE 2026' on Saturday, December 19, 2026, from 10:00 AM to 2:30 PM in the Indoor Auditorium & STEM Block. Students from Classes IV to XI will showcase over 85 working prototypes and visual art installations."
  },
  {
    id: "CIR-2026-031",
    title: "Winter Vacation Schedule & Office Timings Notification",
    category: "Holidays",
    date: "Nov 12, 2026",
    isNew: false,
    summary: "School will remain closed for Winter Break from December 24, 2026 to January 04, 2027. Classes resume January 05, 2027.",
    body: "Please be informed that the Winter Vacation for all classes (Nursery to Class XII) will be observed from Thursday, December 24, 2026, to Monday, January 04, 2027. Regular classes will resume on Tuesday, January 05, 2027. The Administrative & Admissions Office will remain functional on working days from 9:30 AM to 2:00 PM."
  },
  {
    id: "CIR-2026-027",
    title: "Scholarship Merit Test (KSAT) Registration for Class XI Aspirants",
    category: "Admissions",
    date: "Nov 04, 2026",
    isNew: false,
    summary: "Up to 75% tuition fee waiver for meritorious students appearing in the Kiran Scholastic Aptitude Test.",
    body: "Students currently enrolled in Class X across recognized boards are eligible to register for the Kiran Scholastic Aptitude Test (KSAT). Top rankers receive merit scholarships ranging from 25% to 75% on annual tuition fees for Class XI."
  }
];
