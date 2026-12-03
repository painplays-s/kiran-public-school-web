export interface GalleryItem {
  id: number;
  title: string;
  category: string;
  caption: string;
  accent: string;
  secondary: string;
  tag: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 1,
    title: "Main Academic Block & Central Courtyard",
    category: "Campus",
    caption: "Eco-friendly, sunlit 4-acre green campus with smart-enabled classrooms and amphitheatre.",
    accent: "#1E3A8A",
    secondary: "#3B82F6",
    tag: "Infrastructure"
  },
  {
    id: 2,
    title: "Atal Tinkering & Robotics Innovation Lab",
    category: "Labs",
    caption: "Equipped with 3D printers, Arduino/Raspberry Pi kits, IoT sensors, and prototyping benches.",
    accent: "#0F766E",
    secondary: "#14B8A6",
    tag: "STEM & Robotics"
  },
  {
    id: 3,
    title: "Senior Secondary Chemistry & Physics Labs",
    category: "Labs",
    caption: "CBSE-compliant modern laboratories with individual workstations and safety fume hoods.",
    accent: "#4338CA",
    secondary: "#6366F1",
    tag: "Pure Sciences"
  },
  {
    id: 4,
    title: "400m Athletics Track & Football Arena",
    category: "Sports",
    caption: "FIFA-standard turf ground, synthetic basketball courts, and dedicated cricket practice nets.",
    accent: "#B45309",
    secondary: "#F59E0B",
    tag: "Athletics"
  },
  {
    id: 5,
    title: "Annual Cultural Symphony & Convocation",
    category: "Cultural Events",
    caption: "750-seater acoustically engineered auditorium hosting theatre, classical music, and debates.",
    accent: "#9D174D",
    secondary: "#EC4899",
    tag: "Performing Arts"
  },
  {
    id: 6,
    title: "Digital Knowledge Resource Library",
    category: "Campus",
    caption: "Over 18,000 physical volumes, periodicals, and e-journal reading terminals for senior scholars.",
    accent: "#1E40AF",
    secondary: "#60A5FA",
    tag: "Learning Hub"
  }
];
