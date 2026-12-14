export type PillarIcon =
  | 'FlaskConical'
  | 'Monitor'
  | 'Trophy'
  | 'ShieldCheck'
  | 'GraduationCap'
  | 'BookOpen'
  | 'Library'
  | 'Building2'
  | 'Award'
  | 'HeartHandshake'
  | 'Sparkles'
  | 'Bus';

export const CAMPUS_PILLARS: { icon: PillarIcon; title: string; desc: string }[] = [
  {
    icon: 'FlaskConical',
    title: 'STEM & Robotics Labs',
    desc: 'Dedicated Physics, Chemistry, Biology, AI & Robotics labs fostering hands-on inquiry.',
  },
  {
    icon: 'Monitor',
    title: 'Smart Digital Classrooms',
    desc: 'Interactive audio-visual boards and ergonomic seating across every academic wing.',
  },
  {
    icon: 'Trophy',
    title: 'Sports & Athletics Arena',
    desc: 'Professional coaching in football, basketball, athletics, badminton, and yoga.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Safe & GPS-Enabled Campus',
    desc: '24/7 CCTV surveillance, infirmary care, and GPS-tracked transport fleet.',
  },
];

export const HOME_STATS = [
  { value: '28+ Yrs', label: 'Educational Legacy' },
  { value: '100%', label: 'Board Pass Rate' },
  { value: '1 : 22', label: 'Teacher-Student Ratio' },
];

export const PRINCIPAL_MESSAGE = {
  quote:
    'At Kiran Public School, we believe every child carries unique intellectual and creative potential. Our NEP 2020-aligned pedagogy blends conceptual clarity with experiential laboratory work, arts, and sportsmanship.',
  response:
    'We partner closely with parents to ensure every student graduates not only with strong board results, but with empathy, resilience, and leadership readiness.',
  name: 'Dr. Ananya Sharma, Ph.D., M.Ed.',
  credential: "Principal - National Teachers' Awardee",
  image: '/images/principal-placeholder.svg',
};
