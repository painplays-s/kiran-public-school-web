import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { adminApi } from './api';
import type { AdminOptions } from '../types';

const AdminOptionsContext = createContext<AdminOptions | null>(null);

async function loadCategoryNames(resource: string): Promise<string[]> {
  try {
    const result = await adminApi.list(resource, { pageSize: 200, sort: 'name', dir: 'asc' });
    return result.data
      .map((row) => String((row as Record<string, unknown>).name ?? '').trim())
      .filter(Boolean);
  } catch {
    return [];
  }
}

export function AdminOptionsProvider({ children }: { children: ReactNode }) {
  const [noticeCategories, setNoticeCategories] = useState<string[]>([]);
  const [galleryCategories, setGalleryCategories] = useState<string[]>([]);

  const reload = useCallback(async () => {
    const [notice, gallery] = await Promise.all([
      loadCategoryNames('notice_categories'),
      loadCategoryNames('gallery_categories'),
    ]);
    setNoticeCategories(notice);
    setGalleryCategories(gallery);
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  const value = useMemo<AdminOptions>(
    () => ({ noticeCategories, galleryCategories, reload }),
    [noticeCategories, galleryCategories, reload],
  );

  return <AdminOptionsContext.Provider value={value}>{children}</AdminOptionsContext.Provider>;
}

export function useAdminOptions(): AdminOptions {
  const context = useContext(AdminOptionsContext);
  if (!context) throw new Error('useAdminOptions must be used inside AdminOptionsProvider');
  return context;
}
