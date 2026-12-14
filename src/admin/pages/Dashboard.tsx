import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bell,
  Images,
  Inbox,
  ListOrdered,
  MessageSquare,
  Plus,
  Settings,
  Trophy,
  Upload,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { adminApi } from '../lib/api';
import { btn, Card, PageHeader, Spinner } from '../components/ui';

interface Stats {
  counts: {
    notices: number;
    gallery: number;
    faculty: number;
    toppers: number;
    steps: number;
    enquiries: number;
    newEnquiries: number;
  };
  recentEnquiries: Array<{
    id: number;
    student_name: string;
    admission_class: string;
    contact_no: string;
    status: string;
    created_at: string;
  }>;
  recentNotices: Array<{
    id: number;
    notice_code: string;
    title: string;
    notice_date: string;
    is_new: number;
  }>;
}

function formatDateTime(value: string): string {
  if (!value) return '—';
  const date = new Date(value.replace(' ', 'T'));
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

const STATUS_STYLES: Record<string, string> = {
  new: 'bg-amber-100 text-amber-800',
  contacted: 'bg-blue-100 text-blue-800',
  closed: 'bg-slate-100 text-slate-600',
};

function StatCard({
  icon: Icon,
  label,
  value,
  to,
  highlight,
}: {
  icon: LucideIcon;
  label: string;
  value: number;
  to: string;
  highlight?: boolean;
}) {
  return (
    <Link
      to={to}
      className={`group rounded-2xl border p-5 transition hover:-translate-y-0.5 hover:shadow-md ${
        highlight
          ? 'border-amber-300 bg-gradient-to-br from-amber-50 to-white'
          : 'border-slate-200 bg-white'
      }`}
    >
      <div className="flex items-center justify-between">
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center ${
            highlight ? 'bg-amber-500 text-slate-950' : 'bg-slate-900 text-amber-400'
          }`}
        >
          <Icon className="w-5 h-5" />
        </div>
        <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-slate-500 transition" />
      </div>
      <p className="mt-4 text-3xl font-extrabold text-slate-900 tabular-nums">{value}</p>
      <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mt-0.5">{label}</p>
    </Link>
  );
}

export default function Dashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    adminApi
      .stats()
      .then((data) => {
        if (active) setStats(data as Stats);
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : 'Could not load dashboard.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  if (loading) return <Spinner label="Loading dashboard…" />;

  if (error) {
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-sm font-medium text-rose-700">
        {error}
      </div>
    );
  }

  if (!stats) return null;

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="A quick snapshot of your website content and incoming enquiries."
        actions={
          <>
            <Link to="/admincms/notices/new" className={btn.primary}>
              <Plus className="w-4 h-4" />
              New notice
            </Link>
            <Link to="/admincms/media" className={btn.secondary}>
              <Upload className="w-4 h-4" />
              Upload media
            </Link>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={Inbox}
          label="New enquiries"
          value={stats.counts.newEnquiries}
          to="/admincms/enquiries"
          highlight={stats.counts.newEnquiries > 0}
        />
        <StatCard icon={Bell} label="Notices" value={stats.counts.notices} to="/admincms/notices" />
        <StatCard icon={Images} label="Gallery photos" value={stats.counts.gallery} to="/admincms/gallery_items" />
        <StatCard
          icon={Inbox}
          label="Total enquiries"
          value={stats.counts.enquiries}
          to="/admincms/enquiries"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-3 mt-4">
        <Link
          to="/admincms/faculty_members"
          className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 hover:bg-slate-50"
        >
          <Users className="w-4.5 h-4.5 text-slate-500" />
          <span className="text-sm font-semibold text-slate-700">Faculty</span>
          <span className="ml-auto text-sm font-extrabold text-slate-900">{stats.counts.faculty}</span>
        </Link>
        <Link
          to="/admincms/hslc_toppers"
          className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 hover:bg-slate-50"
        >
          <Trophy className="w-4.5 h-4.5 text-slate-500" />
          <span className="text-sm font-semibold text-slate-700">HSLC toppers</span>
          <span className="ml-auto text-sm font-extrabold text-slate-900">{stats.counts.toppers}</span>
        </Link>
        <Link
          to="/admincms/admission_steps"
          className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 hover:bg-slate-50"
        >
          <ListOrdered className="w-4.5 h-4.5 text-slate-500" />
          <span className="text-sm font-semibold text-slate-700">Admission steps</span>
          <span className="ml-auto text-sm font-extrabold text-slate-900">{stats.counts.steps}</span>
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 mt-6">
        <Card className="lg:col-span-8 overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
            <h2 className="font-extrabold text-slate-900">Recent enquiries</h2>
            <Link to="/admincms/enquiries" className="text-xs font-bold text-amber-700 hover:underline">
              View all
            </Link>
          </div>
          {stats.recentEnquiries.length === 0 ? (
            <p className="px-5 py-10 text-center text-sm text-slate-500">No enquiries yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 text-left text-[11px] uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-5 py-2.5 font-bold">Student</th>
                    <th className="px-4 py-2.5 font-bold">Class</th>
                    <th className="px-4 py-2.5 font-bold">Contact</th>
                    <th className="px-4 py-2.5 font-bold">Status</th>
                    <th className="px-5 py-2.5 font-bold">Received</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {stats.recentEnquiries.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-50/70">
                      <td className="px-5 py-3 font-semibold text-slate-800">{row.student_name}</td>
                      <td className="px-4 py-3 text-slate-600">{row.admission_class}</td>
                      <td className="px-4 py-3 text-slate-600">{row.contact_no}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-bold capitalize ${
                            STATUS_STYLES[row.status] || STATUS_STYLES.new
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-xs text-slate-500">{formatDateTime(row.created_at)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>

        <div className="lg:col-span-4 space-y-4">
          <Card className="p-5">
            <h2 className="font-extrabold text-slate-900 mb-3">Quick actions</h2>
            <div className="space-y-2">
              <Link
                to="/admincms/settings/school"
                className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                <Settings className="w-4 h-4 text-slate-400" /> School information
              </Link>
              <Link
                to="/admincms/settings/principal"
                className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                <MessageSquare className="w-4 h-4 text-slate-400" /> Principal&apos;s message
              </Link>
              <Link
                to="/admincms/seo_pages"
                className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                <Settings className="w-4 h-4 text-slate-400" /> SEO pages
              </Link>
              <Link
                to="/admincms/gallery_items/new"
                className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                <Images className="w-4 h-4 text-slate-400" /> Add gallery photo
              </Link>
            </div>
          </Card>

          <Card className="p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-extrabold text-slate-900">Latest notices</h2>
              <Link to="/admincms/notices" className="text-xs font-bold text-amber-700 hover:underline">
                All
              </Link>
            </div>
            {stats.recentNotices.length === 0 ? (
              <p className="text-sm text-slate-500">No notices yet.</p>
            ) : (
              <ul className="space-y-2.5">
                {stats.recentNotices.map((notice) => (
                  <li key={notice.id}>
                    <Link
                      to={`/admincms/notices/${notice.id}`}
                      className="block rounded-lg px-2 py-1.5 hover:bg-slate-100"
                    >
                      <p className="text-sm font-semibold text-slate-800 line-clamp-1">{notice.title}</p>
                      <p className="text-[11px] text-slate-500">
                        {notice.notice_code} · {notice.notice_date || 'No date'}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
