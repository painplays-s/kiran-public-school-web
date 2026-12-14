import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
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
  Clock,
} from 'lucide-react';
import RouteLink from './RouteLink';
import { useSiteData } from '../context/SiteDataContext';
import { SocialIconLinks } from './SocialLinks';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Academics', path: '/academics' },
  { label: 'Admissions', path: '/admissions' },
  { label: 'Notices', path: '/notices' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact', path: '/contact' },
];

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  const location = useLocation();
  const currentRoute = location.pathname;
  const { data } = useSiteData();
  const { schoolInfo } = data;
  const showBanner = schoolInfo.admissionBannerEnabled && !!schoolInfo.admissionBannerText?.trim();
  const logoUrl = (schoolInfo.logoUrl || '').trim();

  useEffect(() => {
    setLogoFailed(false);
  }, [logoUrl]);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="bg-slate-900 text-slate-200 text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            {showBanner ? (
              <>
                <span className="inline-flex items-center gap-1.5 text-amber-400 font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  {schoolInfo.admissionBannerText}
                </span>
                <span className="hidden sm:inline text-slate-500">|</span>
                <span className="hidden sm:inline text-slate-300 truncate">{schoolInfo.affiliation}</span>
              </>
            ) : (
              <span className="text-slate-300 truncate">{schoolInfo.affiliation}</span>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-3 gap-3">
          <RouteLink
            to="/"
            className="flex items-center gap-3 text-left group cursor-pointer rounded-xl focus-visible:ring-2 focus-visible:ring-blue-900 focus-visible:ring-offset-2"
          >
            {logoUrl && !logoFailed ? (
              <img
                src={logoUrl}
                alt={schoolInfo.shortName || schoolInfo.name || 'School logo'}
                className="w-11 h-11 rounded-xl object-contain bg-white border border-slate-200 shadow-sm group-hover:scale-105 transition-transform"
                onError={() => setLogoFailed(true)}
              />
            ) : (
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-900 to-slate-900 flex items-center justify-center text-amber-400 shadow-md group-hover:scale-105 transition-transform">
                <GraduationCap className="w-6 h-6" />
              </div>
            )}
            <div>
              <span className="block text-base sm:text-lg font-extrabold tracking-tight text-slate-900 leading-tight">
                {schoolInfo.shortName}
              </span>
              <span className="block text-[11px] font-medium text-slate-500 tracking-wide uppercase">
                Est. {schoolInfo.established} • Senior Secondary
              </span>
            </div>
          </RouteLink>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const isActive = currentRoute === link.path;
              const isContact = link.path === '/contact';
              const base =
                'px-3.5 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-blue-900 focus-visible:ring-offset-2';
              const style = isActive
                ? 'bg-blue-50 text-blue-900 shadow-2xs'
                : isContact
                  ? 'text-amber-800 bg-amber-50 ring-1 ring-amber-200 hover:bg-amber-100'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80';
              return (
                <RouteLink
                  key={link.path}
                  to={link.path}
                  aria-current={isActive ? 'page' : undefined}
                  className={`${base} ${style}`}
                >
                  {link.label}
                </RouteLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <RouteLink
              to="/contact#enquiry"
              className="hidden lg:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-sm font-extrabold shadow-sm transition cursor-pointer focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
            >
              Admission Enquiry
              <ArrowRight className="w-4 h-4" />
            </RouteLink>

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
      </div>

      {mobileMenuOpen && (
        <div id="mobile-navigation" className="lg:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-6 shadow-xl">
          <RouteLink
            to="/contact#enquiry"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-center gap-2 mb-3 px-4 py-3 rounded-xl bg-amber-500 text-slate-950 text-sm font-extrabold cursor-pointer focus-visible:ring-2 focus-visible:ring-amber-500"
          >
            Admission Enquiry
            <ArrowRight className="w-4 h-4" />
          </RouteLink>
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
        </div>
      )}
    </header>
  );
};

export const NoticeTicker = () => {
  const { data, loading, hasLiveData } = useSiteData();
  const latest = data.notices.find((notice) => notice.isPinned) || data.notices[0];

  if (loading && !hasLiveData) {
    return (
      <div className="bg-blue-950 text-white border-b border-blue-900" aria-hidden="true">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center gap-3">
          <span className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-500/90 text-slate-950 text-xs font-extrabold uppercase tracking-wider">
            <Bell className="w-3.5 h-3.5" />
            Latest Notice
          </span>
          <div className="h-4 w-full max-w-xl rounded bg-blue-800/70 animate-pulse" />
        </div>
      </div>
    );
  }

  if (!latest) return null;

  return (
    <div className="bg-blue-950 text-white border-b border-blue-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-3 overflow-hidden">
          <span className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-500 text-slate-950 text-xs font-extrabold uppercase tracking-wider">
            <Bell className="w-3.5 h-3.5" />
            Latest Notice
          </span>
          <p className="text-xs sm:text-sm text-blue-100 truncate font-medium">
            {latest.title} – <span className="text-amber-300">{latest.date}</span>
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
};

export const Footer = () => {
  const { data } = useSiteData();
  const { schoolInfo } = data;

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-10 justify-items-center text-center">
          <div className="space-y-4 flex flex-col items-center text-center">
            <div className="flex items-center justify-center gap-3">
              {schoolInfo.logoUrl ? (
                <img
                  src={schoolInfo.logoUrl}
                  alt={schoolInfo.shortName || schoolInfo.name || 'School logo'}
                  className="w-10 h-10 rounded-xl object-contain bg-white p-1"
                  loading="lazy"
                />
              ) : (
                <div className="w-10 h-10 rounded-xl bg-blue-900 flex items-center justify-center text-amber-400">
                  <GraduationCap className="w-6 h-6" />
                </div>
              )}
              <div>
                <h3 className="text-white font-extrabold text-base">{schoolInfo.name}</h3>
                <p className="text-xs text-slate-400">Est. {schoolInfo.established} • Senior Secondary</p>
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
                { label: 'Admission Enquiry', path: '/contact#enquiry' },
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
                <span>{schoolInfo.address}</span>
              </li>
              <li className="flex items-center justify-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{schoolInfo.phone}</span>
              </li>
              <li className="flex items-center justify-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{schoolInfo.email}</span>
              </li>
              <li className="flex items-center justify-center gap-2.5">
                <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{schoolInfo.officeHours}</span>
              </li>
            </ul>
            {(schoolInfo.facebookUrl || schoolInfo.instagramUrl || schoolInfo.whatsappUrl) && (
              <div className="mt-5">
                <p className="text-white font-bold text-sm uppercase tracking-wider mb-3">Connect</p>
                <div className="flex justify-center">
                  <SocialIconLinks schoolInfo={schoolInfo} variant="dark" />
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-x-8 gap-y-2 text-center text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {schoolInfo.name}. All rights reserved.</p>
          <p>{schoolInfo.affiliation}</p>
          <div className="w-full flex flex-col items-center justify-center text-center gap-1">
            <p className="text-center">Created and maintained by BinaryVision Codeworks</p>
            <p className="text-center">Contact: 9365042121</p>
            <p className="text-center">Email: <a href="mailto:owner.binaryvision@gmail.com">owner.binaryvision@gmail.com</a></p>
          </div>
        </div>
      </div>
    </footer>
  );
};

const FALLBACK_SEO: SeoConfigLike = {
  title: 'Kiran Public School',
  description: 'Kiran Public School offers holistic education from Pre-Primary to Class XII.',
  keywords: 'Kiran Public School',
  ogType: 'website',
  robots: 'index, follow',
};

interface SeoConfigLike {
  title: string;
  description: string;
  keywords: string;
  ogType: string;
  robots: string;
}

export const SeoHeadManager = () => {
  const location = useLocation();
  const { data } = useSiteData();
  const currentRoute = location.pathname === '/' ? '/' : location.pathname.replace(/\/+$/, '');
  const seo = data.seo[currentRoute] || data.seo['/404'] || FALLBACK_SEO;
  const domain = (data.schoolInfo.domain || '').replace(/\/+$/, '');
  const canonicalUrl = currentRoute === '/' ? `${domain}/` : `${domain}${currentRoute}`;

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
    upsertMeta('name', 'robots', seo.robots || (currentRoute === '/404' ? 'noindex, follow' : 'index, follow'));
    upsertMeta('property', 'og:title', seo.title);
    upsertMeta('property', 'og:description', seo.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:type', seo.ogType);
    upsertMeta('property', 'og:site_name', data.schoolInfo.name);
    upsertMeta('property', 'og:image', `${domain}/og-image.png`);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', seo.title);
    upsertMeta('name', 'twitter:description', seo.description);
    upsertMeta('name', 'twitter:image', `${domain}/og-image.png`);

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
      name: data.schoolInfo.name,
      url: domain,
      foundingDate: data.schoolInfo.established,
      description: seo.description,
    };
    scriptEl.textContent = JSON.stringify(schemaPayload);
  }, [currentRoute, seo, canonicalUrl, data.schoolInfo]);

  return null;
};
