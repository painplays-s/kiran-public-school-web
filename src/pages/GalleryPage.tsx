import { useState } from 'react';
import { Award, GraduationCap, UserRound } from 'lucide-react';
import Modal from '../components/Modal';
import { FACULTY_MEMBERS, GALLERY_ITEMS, GalleryItem, HSLC_TOPPERS } from '../data/gallery';

const RANK_STYLES: Record<number, { label: string; badge: string; ring: string; icon: string }> = {
  1: { label: '1st', badge: 'bg-amber-100 text-amber-800 border-amber-200', ring: 'ring-amber-200', icon: 'text-amber-600' },
  2: { label: '2nd', badge: 'bg-slate-100 text-slate-700 border-slate-200', ring: 'ring-slate-200', icon: 'text-slate-600' },
  3: { label: '3rd', badge: 'bg-orange-100 text-orange-800 border-orange-200', ring: 'ring-orange-200', icon: 'text-orange-600' }
};

export default function GalleryPage() {
  const [filter, setFilter] = useState('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const categories = ['All', 'Campus', 'Labs', 'Sports', 'Cultural Events', 'Faculties', 'HSLC Toppers'];
  const visibleItems = filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((i) => i.category === filter);
  const isGalleryView = filter !== 'Faculties' && filter !== 'HSLC Toppers';

  return (
    <div className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-amber-600">Campus Life</span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">
              Campus Showcase & Activities
            </h1>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              Explore our learning spaces, student activities, faculty, and academic achievers.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                aria-pressed={filter === cat}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer focus-visible:ring-2 focus-visible:ring-blue-900 ${
                  filter === cat
                    ? 'bg-blue-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {isGalleryView && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {visibleItems.map((item) => (
              <article
                key={item.id}
                className="relative group rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-2xs hover:shadow-lg transition"
              >
                <div className="overflow-hidden relative aspect-video bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    loading="lazy"
                  />
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-slate-950/75 text-white text-[11px] font-bold backdrop-blur-xs">
                    {item.category}
                  </span>
                </div>
                <div className="p-5">
                  <h2 className="font-extrabold text-slate-900 text-base group-hover:text-blue-900 transition">
                    {item.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">{item.caption}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  aria-label={`View ${item.title}`}
                  className="absolute inset-0 z-10 rounded-2xl cursor-pointer focus-visible:ring-2 focus-visible:ring-blue-900 focus-visible:ring-offset-2"
                />
              </article>
            ))}
          </div>
        )}

        {filter === 'Faculties' && (
          <div className="space-y-6">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-extrabold text-slate-900">Our Faculties</h2>
              <p className="text-sm text-slate-600 mt-1">Meet the dedicated educators guiding our students.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {FACULTY_MEMBERS.map((member) => (
                <article key={member.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs hover:shadow-md transition">
                  <div className="aspect-video bg-slate-100">
                    <img
                      src={member.image}
                      alt={`${member.name} - ${member.designation}`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-amber-700">{member.designation}</p>
                    <h3 className="text-base font-extrabold text-slate-900 mt-0.5">{member.name}</h3>
                    <p className="text-xs font-semibold text-blue-900 mt-1">{member.department}</p>
                    <p className="text-sm text-slate-600 leading-relaxed mt-3">{member.note}</p>
                    <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                      <UserRound className="w-3.5 h-3.5" />
                      Faculty Member
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {filter === 'HSLC Toppers' && (
          <div className="space-y-6">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-extrabold text-slate-900">HSLC Toppers</h2>
              <p className="text-sm text-slate-600 mt-1">Celebrating our top performers (1st, 2nd, and 3rd).</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {HSLC_TOPPERS.map((topper) => {
                const style = RANK_STYLES[topper.rank];
                return (
                  <article key={topper.id} className={`bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs ring-1 ${style.ring}`}>
                    <div className="aspect-video bg-slate-100 relative">
                      <img
                        src={topper.image}
                        alt={`${topper.name} - HSLC ${style.label} Rank`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <span className={`absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-extrabold ${style.badge}`}>
                        <Award className={`w-3.5 h-3.5 ${style.icon}`} />
                        {style.label} Rank
                      </span>
                    </div>
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="text-lg font-extrabold text-slate-900 leading-tight">{topper.name}</h3>
                          <p className="text-sm text-slate-600 mt-0.5">{topper.className}</p>
                        </div>
                        <span className="text-xs font-semibold text-slate-500">{topper.year}</span>
                      </div>
                      <div className="mt-4 pt-4 border-t border-slate-200 flex items-center justify-between">
                        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                          <GraduationCap className="w-4 h-4" />
                          HSLC Result
                        </div>
                        <p className="text-sm font-extrabold text-blue-900">{topper.percentage}</p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
            <p className="text-xs text-slate-500">Note: Names, marks, and photos are placeholders. Update them in <code className="px-1 py-0.5 rounded bg-slate-100">src/data/gallery.ts</code> and replace images in <code className="px-1 py-0.5 rounded bg-slate-100">public/images/</code>.</p>
          </div>
        )}
      </div>

      {lightboxItem && (
        <Modal
          onClose={() => setLightboxItem(null)}
          titleId="gallery-item-title"
          panelClassName="max-w-3xl w-full"
        >
          <div className="aspect-video bg-slate-100">
            <img src={lightboxItem.image} alt={lightboxItem.title} className="w-full h-full object-cover" />
          </div>
          <div className="p-6">
            <span className="text-xs font-bold uppercase text-amber-600">{lightboxItem.category}</span>
            <h2 id="gallery-item-title" className="text-xl font-extrabold text-slate-900 mt-0.5">{lightboxItem.title}</h2>
            <p className="text-sm text-slate-600 mt-2">{lightboxItem.caption}</p>
          </div>
        </Modal>
      )}
    </div>
  );
}
