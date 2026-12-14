export const SCHOOL_INFO = {
  name: "Kiran Public School",
  shortName: "Kiran Public School",
  tagline: "Nurturing Curious Minds, Building Principled Leaders",
  affiliation: "A Co-Educational Senior Secondary School",
  established: "1998",
  domain: "https://www.kpsmirza.in",
  phone: "Available on request",
  altPhone: "Admissions office",
  email: "Contact through the school office",
  address: "Campus address available on request",
  officeHours: "School working hours",
  academicYear: "2026–27",
  logoUrl: "",
  admissionBannerEnabled: true,
  admissionBannerText: "Admissions Open 2026–27",
  facebookUrl: "",
  instagramUrl: "",
  whatsappUrl: ""
};

export const ROUTE_SEO_CONFIG: Record<string, { title: string; description: string; keywords: string; ogType: string }> = {
  '/': {
    title: "Kiran Public School | Senior Secondary School",
    description: "Kiran Public School offers holistic education from Pre-Primary to Class XII with modern STEM labs, smart classrooms, and Admissions Open for 2026–27.",
    keywords: "best school, admissions 2026–27, Kiran Public School",
    ogType: "website"
  },
  '/about': {
    title: "About Us | Heritage, Vision & Leadership | Kiran Public School",
    description: "Discover Kiran Public School's 28-year legacy of academic excellence, Principal's message, vision & mission, and experienced faculty.",
    keywords: "about Kiran Public School, principal message, school vision mission, school faculty",
    ogType: "article"
  },
  '/academics': {
    title: "Academics & Campus Facilities | Kiran Public School",
    description: "Explore our NEP-aligned curriculum from Foundational Years to Senior Secondary (Science, Commerce, Humanities), STEM labs, digital library, and sports complex.",
    keywords: "school curriculum, science labs, smart classrooms, school library, school sports",
    ogType: "article"
  },
  '/admissions': {
    title: "Admissions 2026–27 | Fee Structure & Campus Visit | Kiran Public School",
    description: "Apply for Academic Session 2026–27. View transparent fee structure, age eligibility criteria, admission timeline, and call the school office to book a campus visit.",
    keywords: "school admission 2026–27, school fee structure, admission form online",
    ogType: "website"
  },
  '/notices': {
    title: "Notices, Circulars & Exam Schedules | Kiran Public School",
    description: "Official school circulars, examination timetables, holiday announcements, and parent notifications for Academic Session 2026–27.",
    keywords: "school notices, exam date sheet, school circulars, holiday list",
    ogType: "website"
  },
  '/gallery': {
    title: "Campus Gallery & Student Life | Kiran Public School",
    description: "Take a visual tour of our learning spaces, robotics and science labs, sports activities, and cultural celebrations.",
    keywords: "school campus showcase, learning spaces, student life, school infrastructure",
    ogType: "website"
  },
  '/contact': {
    title: "Contact Us & Campus Location | Kiran Public School",
    description: "Reach the Kiran Public School admissions office, request campus directions, and check office hours.",
    keywords: "contact Kiran Public School, school office, campus directions",
    ogType: "website"
  },
  '/404': {
    title: "404 | Page Not Found | Kiran Public School",
    description: "The requested page could not be found on Kiran Public School's portal.",
    keywords: "404 error, page not found",
    ogType: "website"
  }
};
