import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { SeoConfig, SiteData } from '../types';
import { SCHOOL_INFO, ROUTE_SEO_CONFIG } from '../data/site';
import { PRINCIPAL_MESSAGE, CAMPUS_PILLARS, HOME_STATS } from '../data/home';
import { NOTICES_DATA } from '../data/notices';
import { GALLERY_ITEMS, FACULTY_MEMBERS, HSLC_TOPPERS } from '../data/gallery';
import { FEE_STRUCTURE, ADMISSION_STEPS } from '../data/admissions';
import { fetchBootstrap } from '../lib/api';

export const ADMISSION_CLASS_OPTIONS = [
  'Nursery',
  'LKG',
  'UKG',
  'Class I',
  'Class II',
  'Class III',
  'Class IV',
  'Class V',
  'Class VI',
  'Class VII',
  'Class VIII',
  'Class IX',
  'Class XI',
];

const defaultSeo: Record<string, SeoConfig> = Object.fromEntries(
  Object.entries(ROUTE_SEO_CONFIG).map(([route, config]) => [
    route,
    {
      title: config.title,
      description: config.description,
      keywords: config.keywords,
      ogType: config.ogType,
      robots: route === '/404' ? 'noindex, follow' : 'index, follow',
    },
  ]),
);

const defaultData: SiteData = {
  schoolInfo: SCHOOL_INFO,
  seo: defaultSeo,
  principal: PRINCIPAL_MESSAGE,
  campusPillars: CAMPUS_PILLARS,
  homeStats: HOME_STATS,
  notices: NOTICES_DATA.map((notice) => ({ ...notice, isPinned: false, attachmentUrl: null })),
  noticeCategories: ['Admissions', 'Exams', 'Events', 'Holidays'],
  galleryCategories: ['Campus', 'Labs', 'Sports', 'Cultural Events'],
  galleryItems: GALLERY_ITEMS,
  facultyMembers: FACULTY_MEMBERS,
  hslcToppers: HSLC_TOPPERS,
  admissionSteps: ADMISSION_STEPS,
  feeStructure: FEE_STRUCTURE,
  admissionClasses: ADMISSION_CLASS_OPTIONS,
};

interface SiteDataContextValue {
  data: SiteData;
  loading: boolean;
  hasLiveData: boolean;
  error: string | null;
  refresh: () => void;
}

const SiteDataContext = createContext<SiteDataContextValue>({
  data: defaultData,
  loading: false,
  hasLiveData: false,
  error: null,
  refresh: () => {},
});

export function SiteDataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<SiteData>(defaultData);
  const [loading, setLoading] = useState(true);
  const [hasLiveData, setHasLiveData] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const remote = await fetchBootstrap();
      if (remote && remote.schoolInfo) {
        setData((prev) => ({
          ...prev,
          ...remote,
          schoolInfo: remote.schoolInfo ?? prev.schoolInfo,
          seo: { ...prev.seo, ...(remote.seo || {}) },
        }));
        setHasLiveData(true);
      }
      setError(null);
    } catch {
      // Keep bundled fallback content so the public site always renders.
      setError('Live content is temporarily unavailable ? showing the last published version.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const value = useMemo<SiteDataContextValue>(
    () => ({ data, loading, hasLiveData, error, refresh: load }),
    [data, loading, hasLiveData, error, load],
  );

  return <SiteDataContext.Provider value={value}>{children}</SiteDataContext.Provider>;
}

export function useSiteData(): SiteDataContextValue {
  return useContext(SiteDataContext);
}
