export interface SchoolInfo {
  name: string;
  shortName: string;
  tagline: string;
  affiliation: string;
  established: string;
  domain: string;
  phone: string;
  altPhone: string;
  email: string;
  address: string;
  officeHours: string;
  academicYear: string;
  logoUrl: string;
  admissionBannerEnabled: boolean;
  admissionBannerText: string;
  facebookUrl: string;
  instagramUrl: string;
  whatsappUrl: string;
}

export interface SeoConfig {
  title: string;
  description: string;
  keywords: string;
  ogType: string;
  robots: string;
}

export interface PrincipalMessage {
  quote: string;
  response: string;
  name: string;
  credential: string;
  image: string;
}

export interface CampusPillar {
  icon: string;
  title: string;
  desc: string;
}

export interface HomeStat {
  value: string;
  label: string;
}

export interface NoticeItem {
  id: string;
  dbId?: number;
  title: string;
  category: string;
  date: string;
  isNew: boolean;
  isPinned?: boolean;
  summary: string;
  body: string;
  attachmentUrl?: string | null;
}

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

export interface HslcTopper {
  id: number;
  rank: number;
  name: string;
  className: string;
  percentage: string;
  year: string;
  image: string;
}

export interface FeeRow {
  grade: string;
  registration: string;
  admissionFee: string;
  quarterlyTuition: string;
  annualCharges: string;
}

export interface AdmissionStep {
  step: string;
  title: string;
  desc: string;
}

export interface SiteData {
  schoolInfo: SchoolInfo;
  seo: Record<string, SeoConfig>;
  principal: PrincipalMessage;
  campusPillars: CampusPillar[];
  homeStats: HomeStat[];
  notices: NoticeItem[];
  noticeCategories: string[];
  galleryCategories: string[];
  galleryItems: GalleryItem[];
  facultyMembers: FacultyMember[];
  hslcToppers: HslcTopper[];
  admissionSteps: AdmissionStep[];
  feeStructure: FeeRow[];
  admissionClasses: string[];
}
