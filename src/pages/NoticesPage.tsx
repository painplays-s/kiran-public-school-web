import { useMemo, useState } from 'react';
import { Calendar, FileText, Search, Printer } from 'lucide-react';
import Modal from '../components/Modal';
import { SCHOOL_INFO } from '../data/site';
import { NOTICES_DATA, NoticeItem } from '../data/notices';

const categories = ['All', 'Admissions', 'Exams', 'Events', 'Holidays'];

export default function NoticesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCircular, setActiveCircular] = useState<NoticeItem | null>(null);

  const filteredNotices = useMemo(() => {
    const query = searchQuery.toLowerCase();
    return NOTICES_DATA.filter((item) => {
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesQuery =
        item.title.toLowerCase().includes(query) ||
        item.summary.toLowerCase().includes(query) ||
        item.id.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="py-12 sm:py-16 bg-slate-50 min-h-[75vh]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-amber-600">Official Announcements</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">
            Notices, Circulars & Exam Schedules
          </h1>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Filter circulars by category or open any official notice to view and print.
          </p>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={selectedCategory === cat}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer focus-visible:ring-2 focus-visible:ring-blue-900 ${
                  selectedCategory === cat
                    ? 'bg-blue-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search notices or circular ID..."
              aria-label="Search notices or circular ID"
              className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-slate-300 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-900"
            />
          </div>
        </div>

        <div className="space-y-4">
          {filteredNotices.length === 0 ? (
            <div className="bg-white p-10 rounded-2xl border border-slate-200 text-center">
              <p className="font-bold text-slate-800">No matching circulars found.</p>
              <p className="text-xs text-slate-500 mt-1">Try resetting the category filter or search keyword.</p>
            </div>
          ) : (
            filteredNotices.map((notice) => (
              <div
                key={notice.id}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs hover:border-blue-300 transition flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono font-bold text-slate-500">{notice.id}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-900 text-xs font-bold">
                      {notice.category}
                    </span>
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {notice.date}
                    </span>
                    {notice.isNew && (
                      <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-extrabold uppercase">
                        New
                      </span>
                    )}
                  </div>
                  <h2 className="text-lg font-extrabold text-slate-900">{notice.title}</h2>
                  <p className="text-sm text-slate-600">{notice.summary}</p>
                </div>

                <button
                  onClick={() => setActiveCircular(notice)}
                  className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-blue-900 text-white text-xs font-bold transition cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-amber-400" />
                  Read Circular
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {activeCircular && (
        <Modal
          onClose={() => setActiveCircular(null)}
          titleId="circular-title"
          panelClassName="max-w-xl w-full"
        >
          <div className="bg-blue-950 text-white px-6 py-4 pr-16">
            <p className="text-xs text-amber-400 font-mono font-bold">{activeCircular.id}</p>
            <h3 id="circular-title" className="font-bold text-base">Official School Circular</h3>
          </div>
          <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
            <div className="border-b border-slate-200 pb-3">
              <p className="text-xs font-bold text-slate-500 uppercase">{SCHOOL_INFO.name}</p>
              <h4 className="text-xl font-extrabold text-slate-900 mt-1">{activeCircular.title}</h4>
              <p className="text-xs text-slate-500 mt-1">Issued on: {activeCircular.date} • Category: {activeCircular.category}</p>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
              {activeCircular.body}
            </p>
            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-slate-500 font-semibold">Sd/- Principal, {SCHOOL_INFO.shortName}</span>
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold cursor-pointer focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
              >
                <Printer className="w-4 h-4" />
                Print / Save PDF
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
