import { lazy, Suspense, useEffect } from 'react';
import { Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { Navbar, Footer, NoticeTicker, SeoHeadManager } from './components/Layout';
import { FloatingSocialLinks } from './components/SocialLinks';
import PublicPageSkeleton from './components/PublicPageSkeleton';
import { useSiteData } from './context/SiteDataContext';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import AcademicsPage from './pages/AcademicsPage';
import AdmissionsPage from './pages/AdmissionsPage';
import NoticesPage from './pages/NoticesPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import Custom404Page from './pages/Custom404Page';

const AdminApp = lazy(() => import('./admin/AdminApp'));

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0 });
  }, [pathname, hash]);

  return null;
}

function PublicLayout() {
  const { loading, hasLiveData, error, refresh } = useSiteData();
  const showSkeleton = loading && !hasLiveData;
  const showError = !loading && !hasLiveData && !!error;

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 font-sans antialiased selection:bg-amber-200 selection:text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:top-3 focus:left-3 focus:rounded-lg focus:bg-blue-900 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        Skip to content
      </a>
      <SeoHeadManager />
      {!showSkeleton && !showError && <Navbar />}
      {!showSkeleton && !showError && <NoticeTicker />}
      <main id="main-content" className="flex-1">
        {showSkeleton ? (
          <PublicPageSkeleton />
        ) : showError ? (
          <div className="min-h-[60vh] flex items-center justify-center px-4 py-16 bg-slate-50">
            <div className="max-w-md w-full text-center bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
              <AlertCircle className="w-10 h-10 text-amber-500 mx-auto mb-4" />
              <h1 className="text-xl font-extrabold text-slate-900">Unable to load content</h1>
              <p className="text-sm text-slate-600 mt-2">
                The latest site content could not be loaded right now. Please check your connection and try again.
              </p>
              <button
                type="button"
                onClick={refresh}
                className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-900 text-white text-sm font-bold hover:bg-blue-800 transition"
              >
                <RefreshCw className="w-4 h-4" />
                Retry
              </button>
            </div>
          </div>
        ) : (
          <Outlet />
        )}
      </main>
      {!showSkeleton && !showError && <Footer />}
      {!showSkeleton && !showError && <FloatingSocialLinksGate />}
    </div>
  );
}

function FloatingSocialLinksGate() {
  const { data, hasLiveData } = useSiteData();
  if (!hasLiveData) return null;
  return <FloatingSocialLinks schoolInfo={data.schoolInfo} />;
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Suspense
        fallback={
          <div className="min-h-screen grid place-items-center bg-slate-50 text-slate-500 text-sm">
            Loading…
          </div>
        }
      >
        <Routes>
          <Route path="/admincms/*" element={<AdminApp />} />
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/academics" element={<AcademicsPage />} />
            <Route path="/admissions" element={<AdmissionsPage />} />
            <Route path="/notices" element={<NoticesPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Custom404Page />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  );
}
