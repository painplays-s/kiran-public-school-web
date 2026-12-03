import { useState } from 'react';
import Modal from '../components/Modal';
import { GALLERY_ITEMS, GalleryItem } from '../data/gallery';
import { GalleryArtwork } from '../components/Illustrations';

export default function GalleryPage() {
  const [filter, setFilter] = useState('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const categories = ['All', 'Campus', 'Labs', 'Sports', 'Cultural Events'];
  const visibleItems = filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((i) => i.category === filter);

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
              Explore our learning spaces, student activities, and campus life through a visual showcase.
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="relative group rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-2xs hover:shadow-lg transition"
            >
              <div className="overflow-hidden relative">
                <GalleryArtwork item={item} />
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
      </div>

      {lightboxItem && (
        <Modal
          onClose={() => setLightboxItem(null)}
          titleId="gallery-item-title"
          panelClassName="max-w-2xl w-full"
        >
          <GalleryArtwork item={lightboxItem} />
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
