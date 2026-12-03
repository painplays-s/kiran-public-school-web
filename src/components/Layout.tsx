import { useEffect, useState } from 'react';
import {
  GraduationCap,
  Sparkles,
  Menu,
  X,
  ChevronRight,
  ArrowRight,
  Bell,
  MapPin,
  Phone,
  Mail,
  Clock
} from 'lucide-react';
import RouteLink from './RouteLink';
import { SCHOOL_INFO, ROUTE_SEO_CONFIG } from '../data/site';
import { NOTICES_DATA } from '../data/notices';

interface NavbarProps {
  currentRoute: string;
}

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Academics', path: '/academics' },
  { label: 'Admissions', path: '/admissions' },
  { label: 'Notices', path: '/notices' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact', path: '/contact' }
];

export const Navbar = ({ currentRoute }: NavbarProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="bg-slate-900 text-slate-200 text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-amber-400 font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              Admissions Open {SCHOOL_INFO.academicYear}
            </span>
            <span className="hidden sm:inline text-slate-500">|</span>
            <span className="hidden sm:inline text-slate-300">{SCHOOL_INFO.affiliation}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-3">
          <RouteLink
            to="/"
            className="flex items-center gap-3 text-left group cursor-pointer rounded-xl focus-visible:ring-2 focus-visible:ring-blue-900 focus-visible:ring-offset-2"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-900 to-slate-900 flex items-center justify-center text-amber-400 shadow-md group-hover:scale-105 transition-transform">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <span className="block text-base sm:text-lg font-extrabold tracking-tight text-slate-900 leading-tight">
                {SCHOOL_INFO.shortName}
              </span>
              <span className="block text-[11px] font-medium text-slate-500 tracking-wide uppercase">
                Est. {SCHOOL_INFO.established} • CBSE Senior Secondary
              </span>
            </div>
          </RouteLink>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const isActive = currentRoute === link.path;
              return (
                <RouteLink
                  key={link.path}
                  to={link.path}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-blue-900 focus-visible:ring-offset-2 ${
                    isActive
                      ? 'bg-blue-50 text-blue-900 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                  }`}
                >
                  {link.label}
                </RouteLink>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <RouteLink
              to="/admissions"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-bold shadow-sm transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
            >
              Apply Now
              <ArrowRight className="w-4 h-4" />
            </RouteLink>
          </div>

          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl text-slate-700 hover:bg-slate-100 border border-slate-200 transition cursor-pointer focus-visible:ring-2 focus-visible:ring-blue-900"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div id="mobile-navigation" className="lg:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-6 shadow-xl">
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            {navLinks.map((link) => {
              const isActive = currentRoute === link.path;
              return (
                <RouteLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition cursor-pointer focus-visible:ring-2 focus-visible:ring-blue-900 ${
                    isActive
                      ? 'bg-blue-900 text-white'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span>{link.label}</span>
                  <ChevronRight className="w-4 h-4 opacity-70" />
                </RouteLink>
              );
            })}
          </nav>
          <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col gap-2.5">
            <RouteLink
              to="/admissions"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 rounded-xl bg-amber-600 text-white font-bold text-sm shadow-sm text-center cursor-pointer focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
            >
              Apply Now ({SCHOOL_INFO.academicYear})
            </RouteLink>
          </div>
        </div>
      )}
    </header>
  );
};

export const NoticeTicker = () => (
  <div className="bg-blue-950 text-white border-b border-blue-900">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
      <div className="flex items-center gap-3 overflow-hidden">
        <span className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-500 text-slate-950 text-xs font-extrabold uppercase tracking-wider">
          <Bell className="w-3.5 h-3.5" />
          Latest Notice
        </span>
        <p className="text-xs sm:text-sm text-blue-100 truncate font-medium">
          {NOTICES_DATA[0].title} – <span className="text-amber-300">{NOTICES_DATA[0].date}</span>
        </p>
      </div>
      <RouteLink
        to="/notices"
        className="shrink-0 inline-flex items-center gap-1 text-xs font-bold text-amber-400 hover:text-amber-300 transition cursor-pointer focus-visible:ring-2 focus-visible:ring-amber-400"
      >
        All Circulars
        <ArrowRight className="w-3.5 h-3.5" />
      </RouteLink>
    </div>
  </div>
);

export const Footer = () => (
  <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-10 justify-items-center text-center">
        <div className="space-y-4 flex flex-col items-center text-center">
          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-900 flex items-center justify-center text-amber-400">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-white font-extrabold text-base">{SCHOOL_INFO.name}</h3>
              <p className="text-xs text-slate-400">Est. {SCHOOL_INFO.established} • CBSE Affiliated</p>
            </div>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">
            Empowering learners with academic rigor, ethical values, and modern STEM and creative skills in a safe, inclusive environment.
          </p>
        </div>

        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Quick Links</h4>
          <ul className="space-y-2.5 text-sm">
            {[
              { label: 'About Our Heritage', path: '/about' },
              { label: 'Academics & Facilities', path: '/academics' },
              { label: 'Admissions & Fee Structure', path: '/admissions' },
              { label: 'Notices & Exam Circulars', path: '/notices' },
              { label: 'Campus Showcase', path: '/gallery' },
              { label: 'Contact & Directions', path: '/contact' }
            ].map((item) => (
              <li key={item.path}>
                <RouteLink
                  to={item.path}
                  className="text-slate-400 hover:text-amber-400 transition flex items-center justify-center gap-1.5 cursor-pointer focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
                  {item.label}
                </RouteLink>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Campus Office</h4>
          <ul className="space-y-3 text-sm text-slate-400">
            <li className="flex items-start justify-center gap-2.5 text-center">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
              <span>{SCHOOL_INFO.address}</span>
            </li>
            <li className="flex items-center justify-center gap-2.5">
              <Phone className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{SCHOOL_INFO.phone}</span>
            </li>
            <li className="flex items-center justify-center gap-2.5">
              <Mail className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{SCHOOL_INFO.email}</span>
            </li>
            <li className="flex items-center justify-center gap-2.5">
              <Clock className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{SCHOOL_INFO.officeHours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-x-8 gap-y-2 text-center text-xs text-slate-500">
        <p>© {new Date().getFullYear()} {SCHOOL_INFO.name}. All rights reserved.</p>
        <p>{SCHOOL_INFO.affiliation}</p>
        <p>Created and maintained by Somendra Sarkar</p>
      </div>
    </div>
  </footer>
);

interface SeoHeadManagerProps {
  currentRoute: string;
}

export const SeoHeadManager = ({ currentRoute }: SeoHeadManagerProps) => {
  const seo = ROUTE_SEO_CONFIG[currentRoute] || ROUTE_SEO_CONFIG['/404'];
  const canonicalUrl = currentRoute === '/' ? `${SCHOOL_INFO.domain}/` : `${SCHOOL_INFO.domain}${currentRoute}`;

  useEffect(() => {
    document.title = seo.title;

    const upsertMeta = (attrName: string, attrValue: string, content: string) => {
      let tag = document.querySelector(`meta[${attrName}="${attrValue}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attrName, attrValue);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    upsertMeta('name', 'description', seo.description);
    upsertMeta('name', 'keywords', seo.keywords);
    upsertMeta('name', 'robots', currentRoute === '/404' ? 'noindex, follow' : 'index, follow');
    upsertMeta('property', 'og:title', seo.title);
    upsertMeta('property', 'og:description', seo.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:type', seo.ogType);
    upsertMeta('property', 'og:site_name', SCHOOL_INFO.name);
    upsertMeta('property', 'og:image', `${SCHOOL_INFO.domain}/og-image.png`);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', seo.title);
    upsertMeta('name', 'twitter:description', seo.description);
    upsertMeta('name', 'twitter:image', `${SCHOOL_INFO.domain}/og-image.png`);

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    const schemaScriptId = 'kiran-school-jsonld';
    let scriptEl = document.getElementById(schemaScriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script') as HTMLScriptElement;
      scriptEl.id = schemaScriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }

    const schemaPayload = {
      '@context': 'https://schema.org',
      '@type': 'School',
      name: SCHOOL_INFO.name,
      url: SCHOOL_INFO.domain,
      foundingDate: SCHOOL_INFO.established,
      description: seo.description
    };
    scriptEl.textContent = JSON.stringify(schemaPayload);
  }, [currentRoute, seo, canonicalUrl]);

  return null;
};
