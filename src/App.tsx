import { useEffect, useState } from 'react';
import { Navbar, Footer, NoticeTicker, SeoHeadManager } from './components/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import AcademicsPage from './pages/AcademicsPage';
import AdmissionsPage from './pages/AdmissionsPage';
import NoticesPage from './pages/NoticesPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import Custom404Page from './pages/Custom404Page';
import { getInitialRoute, isValidRoute, subscribeToRouteChanges } from './router';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<string>(getInitialRoute);

  useEffect(() => subscribeToRouteChanges(setCurrentRoute), []);

  const effectiveSeoRoute = isValidRoute(currentRoute) ? currentRoute : '/404';

  const renderPage = () => {
    switch (currentRoute) {
      case '/':
        return <HomePage />;
      case '/about':
        return <AboutPage />;
      case '/academics':
        return <AcademicsPage />;
      case '/admissions':
        return <AdmissionsPage />;
      case '/notices':
        return <NoticesPage />;
      case '/gallery':
        return <GalleryPage />;
      case '/contact':
        return <ContactPage />;
      default:
        return <Custom404Page attemptedPath={currentRoute} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 font-sans antialiased selection:bg-amber-200 selection:text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:top-3 focus:left-3 focus:rounded-lg focus:bg-blue-900 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        Skip to content
      </a>
      <SeoHeadManager currentRoute={effectiveSeoRoute} />
      <Navbar currentRoute={currentRoute} />
      <NoticeTicker />
      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}
