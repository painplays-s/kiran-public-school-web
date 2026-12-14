export interface GalleryItem {
  id: number;
  title: string;
  category: string;
  caption: string;
  image: string;
  tag: string;
}

export interface FacultyMember {
  id: number;
  name: string;
  designation: string;
  department: string;
  image: string;
  note: string;
}

export interface HSLCTopper {
  id: number;
  rank: 1 | 2 | 3;
  name: string;
  className: string;
  percentage: string;
  year: string;
  image: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 1,
    title: "Main Academic Block & Central Courtyard",
    category: "Campus",
    caption: "Eco-friendly, sunlit 4-acre green campus with smart-enabled classrooms and amphitheatre.",
    image: "/images/gallery-campus.svg",
    tag: "Infrastructure"
  },
  {
    id: 2,
    title: "Atal Tinkering & Robotics Innovation Lab",
    category: "Labs",
    caption: "Equipped with 3D printers, Arduino/Raspberry Pi kits, IoT sensors, and prototyping benches.",
    image: "/images/gallery-lab.svg",
    tag: "STEM & Robotics"
  },
  {
    id: 3,
    title: "Senior Secondary Chemistry & Physics Labs",
    category: "Labs",
    caption: "Modern, standards-compliant laboratories with individual workstations and safety fume hoods.",
    image: "/images/gallery-lab.svg",
    tag: "Pure Sciences"
  },
  {
    id: 4,
    title: "400m Athletics Track & Football Arena",
    category: "Sports",
    caption: "FIFA-standard turf ground, synthetic basketball courts, and dedicated cricket practice nets.",
    image: "/images/gallery-sports.svg",
    tag: "Athletics"
  },
  {
    id: 5,
    title: "Annual Cultural Symphony & Convocation",
    category: "Cultural Events",
    caption: "750-seater acoustically engineered auditorium hosting theatre, classical music, and debates.",
    image: "/images/gallery-cultural.svg",
    tag: "Performing Arts"
  },
  {
    id: 6,
    title: "Digital Knowledge Resource Library",
    category: "Campus",
    caption: "Over 18,000 physical volumes, periodicals, and e-journal reading terminals for senior scholars.",
    image: "/images/gallery-campus.svg",
    tag: "Learning Hub"
  }
];

export const FACULTY_MEMBERS: FacultyMember[] = [
  {
    id: 1,
    name: "Dr. Ananya Sharma",
    designation: "Principal",
    department: "Administration & Academic Leadership",
    image: "/images/faculty/placeholder.svg",
    note: "Leads the school with a focus on academic excellence, discipline, and student well-being."
  },
  {
    id: 2,
    name: "Mr. Rajiv Kumar",
    designation: "Vice Principal",
    department: "Science & Senior Secondary",
    image: "/images/faculty/placeholder.svg",
    note: "Guides senior students in STEM subjects and supports academic planning."
  },
  {
    id: 3,
    name: "Ms. Priya Das",
    designation: "Senior Faculty",
    department: "Mathematics",
    image: "/images/faculty/placeholder.svg",
    note: "Specializes in conceptual mathematics and board exam preparation."
  },
  {
    id: 4,
    name: "Mr. Amit Bora",
    designation: "Faculty",
    department: "English & Communication",
    image: "/images/faculty/placeholder.svg",
    note: "Focuses on language skills, literature, and confident communication."
  },
  {
    id: 5,
    name: "Ms. Sunita Devi",
    designation: "Faculty",
    department: "Social Science",
    image: "/images/faculty/placeholder.svg",
    note: "Encourages civic awareness and critical thinking through interactive learning."
  },
  {
    id: 6,
    name: "Mr. Neeraj Singh",
    designation: "Faculty",
    department: "Sports & Physical Education",
    image: "/images/faculty/placeholder.svg",
    note: "Promotes fitness, teamwork, and sportsmanship across all classes."
  }
];

export const HSLC_TOPPERS: HSLCTopper[] = [
  {
    id: 1,
    rank: 1,
    name: "Student Name",
    className: "Class X",
    percentage: "00.0%",
    year: "2026",
    image: "/images/toppers/placeholder.svg"
  },
  {
    id: 2,
    rank: 2,
    name: "Student Name",
    className: "Class X",
    percentage: "00.0%",
    year: "2026",
    image: "/images/toppers/placeholder.svg"
  },
  {
    id: 3,
    rank: 3,
    name: "Student Name",
    className: "Class X",
    percentage: "00.0%",
    year: "2026",
    image: "/images/toppers/placeholder.svg"
  }
];
