import { useEffect, useMemo, useState } from 'react';
import { Award, ArrowRight, Bell, ChevronLeft, ChevronRight } from 'lucide-react';
import RouteLink from '../components/RouteLink';
import { useSiteData } from '../context/SiteDataContext';
import { getIcon } from '../lib/icons';
import { CampusHeroIllustration } from '../components/Illustrations';

export default function HomePage() {
  const { data } = useSiteData();
  const { schoolInfo, notices, campusPillars, homeStats, principal, galleryItems } = data;
  const slides = useMemo(() => galleryItems.filter((item) => item.image?.trim()), [galleryItems]);
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    setActiveSlide((current) => (slides.length === 0 ? 0 : Math.min(current, slides.length - 1)));
  }, [slides.length]);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  const goToSlide = (index: number) => {
    if (slides.length === 0) return;
    setActiveSlide((index + slides.length) % slides.length);
  };

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 pt-10 pb-16 lg:py-20 border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-900 text-xs font-bold">
                <Award className="w-4 h-4 text-amber-600" />
                <span>{schoolInfo.affiliation}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
                Inspiring Academic Excellence &{' '}
                <span className="text-blue-900 underline decoration-amber-400 decoration-4 underline-offset-4">
                  Character
                </span>
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                From foundational early learning to Senior Secondary STEM, Commerce, and Humanities, {schoolInfo.name} prepares confident, compassionate global citizens.
              </p>
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <RouteLink
                  to="/admissions"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-900 hover:bg-blue-950 text-white font-bold text-sm shadow-md transition cursor-pointer focus-visible:ring-2 focus-visible:ring-blue-900 focus-visible:ring-offset-2"
                >
                  Admissions {schoolInfo.academicYear}
                  <ArrowRight className="w-4 h-4" />
                </RouteLink>
                <RouteLink
                  to="/contact#enquiry"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm shadow-md transition cursor-pointer focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
                >
                  Admission Enquiry
                  <ArrowRight className="w-4 h-4" />
                </RouteLink>
                {/* <RouteLink
                  to="/academics"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-100 text-slate-800 font-bold text-sm border border-slate-300 transition cursor-pointer focus-visible:ring-2 focus-visible:ring-blue-900 focus-visible:ring-offset-2"
                >
                  Explore Academics
                </RouteLink> */}
              </div>
              <div className="pt-4 grid grid-cols-3 gap-4 border-t border-slate-200/80">
                {homeStats.map((stat, i) => (
                  <div key={i}>
                    <p className="text-2xl font-extrabold text-slate-900">{stat.value}</p>
                    <p className="text-xs text-slate-500 font-medium">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-6">
              {slides.length === 0 ? (
                <CampusHeroIllustration />
              ) : (
                <div
                  className="relative w-full aspect-[4/3] sm:aspect-[640/460] overflow-hidden rounded-2xl shadow-xl border border-slate-200/80 bg-slate-100"
                  onMouseEnter={() => setPaused(true)}
                  onMouseLeave={() => setPaused(false)}
                  onFocusCapture={() => setPaused(true)}
                  onBlurCapture={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
                  }}
                  aria-roledescription="carousel"
                  aria-label="Campus gallery slideshow"
                >
                  {slides.map((slide, index) => (
                    <div
                      key={slide.id}
                      className={`absolute inset-0 transition-opacity duration-700 ${index === activeSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                      aria-hidden={index !== activeSlide}
                    >
                      <img
                        src={slide.image}
                        alt={slide.title || 'Campus gallery image'}
                        className="w-full h-full object-cover"
                        loading={index === 0 ? 'eager' : 'lazy'}
                        draggable={false}
                      />
                    </div>
                  ))}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent p-4 sm:p-5 pt-16">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                      {slides[activeSlide]?.category || 'Gallery'}
                    </p>
                    <p className="text-sm sm:text-base font-bold text-white mt-0.5 line-clamp-2">
                      {slides[activeSlide]?.title || 'Campus life at Kiran Public School'}
                    </p>
                  </div>
                  {slides.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => goToSlide(activeSlide - 1)}
                        className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-md hover:bg-white transition focus-visible:ring-2 focus-visible:ring-blue-900 focus-visible:ring-offset-2"
                        aria-label="Previous slide"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => goToSlide(activeSlide + 1)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-md hover:bg-white transition focus-visible:ring-2 focus-visible:ring-blue-900 focus-visible:ring-offset-2"
                        aria-label="Next slide"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                      <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 flex items-center gap-1.5">
                        {slides.map((slide, index) => (
                          <button
                            key={slide.id}
                            type="button"
                            onClick={() => goToSlide(index)}
                            className={`h-2.5 rounded-full transition-all focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 ${index === activeSlide ? 'w-6 bg-amber-400' : 'w-2.5 bg-white/70 hover:bg-white'}`}
                            aria-label={`Go to slide ${index + 1}`}
                            aria-current={index === activeSlide ? 'true' : undefined}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 bg-slate-50 rounded-2xl p-7 sm:p-9 border border-slate-200/90 shadow-2xs">
              <span className="text-xs font-extrabold uppercase tracking-wider text-amber-600">
                From the Principal’s Desk
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1.5 mb-4">
                Education That Awakens Curiosity & Purpose
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-4">
                {principal.quote}
              </p>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                {principal.response}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
                <div className="flex items-center gap-3">
                  <img
                    src={principal.image}
                    alt={principal.name}
                    className="w-12 h-12 rounded-full object-cover border border-slate-200 bg-slate-100"
                    loading="lazy"
                  />
                  <div>
                    <p className="font-bold text-slate-900 text-sm">{principal.name}</p>
                    <p className="text-xs text-slate-500">{principal.credential}</p>
                  </div>
                </div>
                <RouteLink
                  to="/about"
                  className="text-sm font-bold text-blue-900 hover:text-amber-600 inline-flex items-center gap-1 transition cursor-pointer focus-visible:ring-2 focus-visible:ring-blue-900"
                >
                  Read Full Vision
                  <ArrowRight className="w-4 h-4" />
                </RouteLink>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <Bell className="w-5 h-5 text-amber-600" />
                  <h3 className="text-lg font-extrabold text-slate-900">Notice Board</h3>
                </div>
                <RouteLink
                  to="/notices"
                  className="text-xs font-bold text-blue-900 hover:underline cursor-pointer focus-visible:ring-2 focus-visible:ring-blue-900"
                >
                  View All Notices
                </RouteLink>
              </div>
              <div className="space-y-3.5">
                {notices.slice(0, 3).map((notice) => (
                  <RouteLink
                    key={notice.id}
                    to="/notices"
                    className="block p-3.5 rounded-xl bg-slate-50 hover:bg-blue-50/60 border border-slate-200/80 transition cursor-pointer group focus-visible:ring-2 focus-visible:ring-blue-900"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-900">
                        {notice.category}
                      </span>
                      <span className="text-[11px] text-slate-500">{notice.date}</span>
                    </div>
                    <p className="text-sm font-bold text-slate-800 group-hover:text-blue-900 line-clamp-2">
                      {notice.title}
                    </p>
                  </RouteLink>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50 border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-extrabold uppercase tracking-wider text-amber-600">
              Why Families Choose Us
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              Designed for Holistic Student Growth
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {campusPillars.map((pillar, i) => {
              const Icon = getIcon(pillar.icon);
              return (
                <div
                  key={i}
                  className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs hover:shadow-md transition"
                >
                  <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-900 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-base mb-2">{pillar.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{pillar.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
