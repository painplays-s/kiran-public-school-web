import { useMemo, useState } from 'react';
import { Calendar, FileText, Search, Printer, Paperclip } from 'lucide-react';
import Modal from '../components/Modal';
import { useSiteData } from '../context/SiteDataContext';
import type { NoticeItem, SchoolInfo } from '../types';

async function downloadCircularPdf(notice: NoticeItem, schoolInfo: SchoolInfo) {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const margin = 48;
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const contentWidth = pageWidth - margin * 2;
  const issuedDate = new Date(notice.date).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });

  doc.setFillColor(15, 23, 42);
  doc.rect(0, 0, pageWidth, 96, 'F');
  doc.setFillColor(245, 158, 11);
  doc.rect(0, 96, pageWidth, 4, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text(schoolInfo.name, margin, 42);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(schoolInfo.affiliation, margin, 60);
  doc.text(`${schoolInfo.address} | ${schoolInfo.officeHours}`, margin, 75);

  let y = 136;
  doc.setTextColor(30, 41, 59);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('OFFICIAL CIRCULAR', margin, y);
  doc.setFont('helvetica', 'normal');
  doc.text(notice.id, pageWidth - margin, y, { align: 'right' });

  y += 24;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  const titleLines = doc.splitTextToSize(notice.title, contentWidth);
  doc.text(titleLines, margin, y);
  y += titleLines.length * 22 + 8;

  doc.setDrawColor(203, 213, 225);
  doc.line(margin, y, pageWidth - margin, y);
  y += 20;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(71, 85, 105);
  doc.text(`Date: ${issuedDate}`, margin, y);
  doc.text(`Category: ${notice.category}`, pageWidth - margin, y, { align: 'right' });
  y += 28;

  doc.setTextColor(30, 41, 59);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(12);
  const lineHeight = 18;
  const paragraphs = notice.body.split(/\r?\n/);

  paragraphs.forEach((paragraph, pIndex) => {
    const trimmed = paragraph.trim();
    if (!trimmed) {
      y += lineHeight * 0.6;
      return;
    }
    const lines = doc.splitTextToSize(trimmed, contentWidth) as string[];
    lines.forEach((line, lineIndex) => {
      if (y > pageHeight - 110) {
        doc.addPage();
        y = margin;
        doc.setTextColor(30, 41, 59);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(12);
      }
      const isLastLine = lineIndex === lines.length - 1;
      if (isLastLine) {
        doc.text(line, margin, y);
      } else {
        const words = line.trim().split(/\s+/);
        if (words.length <= 1) {
          doc.text(line, margin, y);
        } else {
          const wordsWidth = words.reduce((sum, word) => sum + doc.getTextWidth(word), 0);
          const gap = (contentWidth - wordsWidth) / (words.length - 1);
          let x = margin;
          words.forEach((word, wordIndex) => {
            doc.text(word, x, y);
            if (wordIndex < words.length - 1) x += doc.getTextWidth(word) + gap;
          });
        }
      }
      y += lineHeight;
    });
    if (pIndex < paragraphs.length - 1) y += lineHeight * 0.3;
  });

  if (y > pageHeight - 90) {
    doc.addPage();
    y = margin;
  }

  y = Math.max(y + 18, pageHeight - 82);
  doc.setDrawColor(203, 213, 225);
  doc.line(margin, y, pageWidth - margin, y);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text(`Sd/- Principal`, pageWidth - margin, y + 24, { align: 'right' });
  doc.setFont('helvetica', 'normal');
  doc.text(schoolInfo.shortName, pageWidth - margin, y + 40, { align: 'right' });
  doc.setFontSize(9);
  doc.setTextColor(100, 116, 139);
  doc.text(`Generated from ${schoolInfo.domain}`, margin, pageHeight - 32);

  doc.save(`${notice.id}.pdf`);
}

export default function NoticesPage() {
  const { data } = useSiteData();
  const { schoolInfo, notices } = data;
  const categories = ['All', ...data.noticeCategories];
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCircular, setActiveCircular] = useState<NoticeItem | null>(null);

  const filteredNotices = useMemo(() => {
    const query = searchQuery.toLowerCase();
    return notices.filter((item) => {
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesQuery =
        item.title.toLowerCase().includes(query) ||
        item.summary.toLowerCase().includes(query) ||
        item.id.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [notices, selectedCategory, searchQuery]);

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
              <p className="text-xs font-bold text-slate-500 uppercase">{schoolInfo.name}</p>
              <h4 className="text-xl font-extrabold text-slate-900 mt-1">{activeCircular.title}</h4>
              <p className="text-xs text-slate-500 mt-1">Issued on: {activeCircular.date} • Category: {activeCircular.category}</p>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
              {activeCircular.body}
            </p>
            {activeCircular.attachmentUrl && (
              <a
                href={activeCircular.attachmentUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-900 hover:underline"
              >
                <Paperclip className="w-4 h-4" />
                View attached document
              </a>
            )}
            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-slate-500 font-semibold">Sd/- Principal, {schoolInfo.shortName}</span>
              <button
                onClick={() => downloadCircularPdf(activeCircular, schoolInfo)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold cursor-pointer focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
              >
                <Printer className="w-4 h-4" />
                Download PDF
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
