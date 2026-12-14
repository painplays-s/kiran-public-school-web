import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Download,
  Inbox,
  Mail,
  MapPin,
  Phone,
  School,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { adminApi } from '../lib/api';
import { ADMISSION_CLASS_OPTIONS } from '../../context/SiteDataContext';
import {
  btn,
  Card,
  ConfirmDialog,
  inputClass,
  PageHeader,
  Spinner,
  useToast,
} from '../components/ui';

const PAGE_SIZE = 10;

interface Enquiry {
  id: number;
  student_name: string;
  father_name: string;
  mother_name: string;
  email: string;
  contact_no: string;
  admission_class: string;
  present_address: string;
  previous_school: string | null;
  status: string;
  source_ip: string | null;
  created_at: string;
}

const STATUSES = ['new', 'contacted', 'closed'] as const;

const STATUS_STYLES: Record<string, string> = {
  new: 'bg-amber-100 text-amber-800',
  contacted: 'bg-blue-100 text-blue-800',
  closed: 'bg-slate-100 text-slate-600',
};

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

export default function Enquiries() {
  const toast = useToast();
  const [rows, setRows] = useState<Enquiry[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('created_at');
  const [dir, setDir] = useState<'asc' | 'desc'>('desc');
  const [status, setStatus] = useState('');
  const [admissionClass, setAdmissionClass] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [active, setActive] = useState<Enquiry | null>(null);
  const [savingStatus, setSavingStatus] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Enquiry | null>(null);
  const [busy, setBusy] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  const reload = () => setReloadKey((key) => key + 1);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const next = searchInput.trim();
      if (next === search) return;
      setSearch(next);
      setPage(1);
    }, 350);
    return () => window.clearTimeout(timer);
  }, [searchInput, search]);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError('');
    adminApi
      .list<Enquiry>('admission_enquiries', {
        page,
        pageSize: PAGE_SIZE,
        search: search || undefined,
        sort,
        dir,
        status: status || undefined,
        admission_class: admissionClass || undefined,
      })
      .then((result) => {
        if (!mounted) return;
        setRows(result.data);
        setTotal(result.total);
      })
      .catch((err) => {
        if (mounted) setError(err instanceof Error ? err.message : 'Could not load enquiries.');
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [page, search, sort, dir, status, admissionClass, reloadKey]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const exportHref = useMemo(
    () =>
      adminApi.exportUrl('admission_enquiries', {
        search: search || undefined,
        sort,
        dir,
        status: status || undefined,
        admission_class: admissionClass || undefined,
      }),
    [search, sort, dir, status, admissionClass],
  );

  const toggleSort = (key: string) => {
    if (sort === key) {
      setDir((current) => (current === 'asc' ? 'desc' : 'asc'));
    } else {
      setSort(key);
      setDir('asc');
    }
    setPage(1);
  };

  const updateStatus = async (enquiry: Enquiry, nextStatus: string) => {
    setSavingStatus(true);
    try {
      await adminApi.update('admission_enquiries', enquiry.id, { status: nextStatus });
      setActive((current) => (current && current.id === enquiry.id ? { ...current, status: nextStatus } : current));
      setRows((current) =>
        current.map((row) => (row.id === enquiry.id ? { ...row, status: nextStatus } : row)),
      );
      toast.push(`Marked as ${nextStatus}.`);
      reload();
    } catch (err) {
      toast.push(err instanceof Error ? err.message : 'Could not update status.', 'error');
    } finally {
      setSavingStatus(false);
    }
  };

  const runDelete = async () => {
    if (!deleteTarget) return;
    setBusy(true);
    try {
      await adminApi.remove('admission_enquiries', deleteTarget.id);
      toast.push('Enquiry deleted.');
      setDeleteTarget(null);
      setActive(null);
      reload();
    } catch (err) {
      toast.push(err instanceof Error ? err.message : 'Could not delete enquiry.', 'error');
    } finally {
      setBusy(false);
    }
  };

  const filtersActive = Boolean(search || status || admissionClass);

  const SortHeader = ({ label, column }: { label: string; column: string }) => (
    <th className="px-4 py-3 font-bold">
      <button
        type="button"
        onClick={() => toggleSort(column)}
        className="inline-flex items-center gap-1 uppercase tracking-wider hover:text-slate-800"
      >
        {label}
        {sort === column && (dir === 'asc' ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />)}
      </button>
    </th>
  );

  return (
    <div>
      <PageHeader
        title="Admission Enquiries"
        description="Every enquiry submitted through the public admissions form."
        actions={
          <a href={exportHref} className={btn.secondary} download>
            <Download className="w-4 h-4" />
            Export CSV
          </a>
        }
      />

      <Card className="overflow-hidden">
        <div className="flex flex-col gap-3 p-4 border-b border-slate-200 sm:flex-row sm:items-center">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Search name, email, phone…"
              className={`${inputClass} pl-9`}
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={status}
              onChange={(event) => {
                setStatus(event.target.value);
                setPage(1);
              }}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500/60"
            >
              <option value="">All statuses</option>
              {STATUSES.map((value) => (
                <option key={value} value={value}>
                  {value.charAt(0).toUpperCase() + value.slice(1)}
                </option>
              ))}
            </select>
            <select
              value={admissionClass}
              onChange={(event) => {
                setAdmissionClass(event.target.value);
                setPage(1);
              }}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500/60"
            >
              <option value="">All classes</option>
              {ADMISSION_CLASS_OPTIONS.map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
            {filtersActive && (
              <button
                type="button"
                onClick={() => {
                  setSearchInput('');
                  setSearch('');
                  setStatus('');
                  setAdmissionClass('');
                  setPage(1);
                }}
                className={btn.ghost}
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {loading ? (
          <Spinner label="Loading enquiries…" />
        ) : error ? (
          <div className="p-6 text-sm font-medium text-rose-700">{error}</div>
        ) : rows.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
            <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
              <Inbox className="w-6 h-6" />
            </div>
            <div>
              <p className="font-bold text-slate-800">No enquiries found</p>
              <p className="text-sm text-slate-500">
                {filtersActive ? 'Try adjusting your filters.' : 'New enquiries will appear here.'}
              </p>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-left text-[11px] uppercase tracking-wider text-slate-500">
                <tr>
                  <SortHeader label="Student" column="student_name" />
                  <th className="px-4 py-3 font-bold">Parent</th>
                  <SortHeader label="Class" column="admission_class" />
                  <th className="px-4 py-3 font-bold">Contact</th>
                  <SortHeader label="Status" column="status" />
                  <SortHeader label="Received" column="created_at" />
                  <th className="px-4 py-3 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((row) => (
                  <tr
                    key={row.id}
                    className="hover:bg-slate-50/70 cursor-pointer"
                    onClick={() => setActive(row)}
                  >
                    <td className="px-4 py-3">
                      <p className="font-semibold text-slate-800">{row.student_name}</p>
                      <p className="text-[11px] text-slate-500">{row.email}</p>
                    </td>
                    <td className="px-4 py-3 text-slate-600">{row.father_name}</td>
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
                    <td className="px-4 py-3 text-xs text-slate-500">{formatDateTime(row.created_at)}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          type="button"
                          className="rounded-lg px-2.5 py-1.5 text-xs font-bold text-blue-700 hover:bg-blue-50"
                          onClick={(event) => {
                            event.stopPropagation();
                            setActive(row);
                          }}
                        >
                          View
                        </button>
                        <button
                          type="button"
                          className="p-1.5 rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                          onClick={(event) => {
                            event.stopPropagation();
                            setDeleteTarget(row);
                          }}
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="flex flex-col gap-2 border-t border-slate-200 px-4 py-3 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-slate-500">
            {total === 0
              ? '0 enquiries'
              : `Showing ${(page - 1) * PAGE_SIZE + 1}–${Math.min(page * PAGE_SIZE, total)} of ${total}`}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className={btn.secondary}
              onClick={() => setPage((current) => Math.max(1, current - 1))}
              disabled={page <= 1 || loading}
            >
              <ChevronLeft className="w-4 h-4" />
              Prev
            </button>
            <span className="text-xs font-bold text-slate-600 px-1">
              Page {page} / {totalPages}
            </span>
            <button
              type="button"
              className={btn.secondary}
              onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
              disabled={page >= totalPages || loading}
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </Card>

      {active && (
        <div className="fixed inset-0 z-[80]">
          <button
            type="button"
            aria-label="Close"
            onClick={() => setActive(null)}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
          />
          <aside className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col">
            <div className="flex items-start justify-between gap-3 border-b border-slate-200 p-5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-amber-600">Enquiry</p>
                <h2 className="text-lg font-extrabold text-slate-900">{active.student_name}</h2>
                <p className="text-xs text-slate-500 mt-0.5">{formatDateTime(active.created_at)}</p>
              </div>
              <button
                type="button"
                onClick={() => setActive(null)}
                className="p-2 rounded-lg text-slate-400 hover:bg-slate-100"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2.5 text-sm">
                <p className="flex items-center gap-2 text-slate-600">
                  <Mail className="w-4 h-4 text-slate-400" />
                  <a href={`mailto:${active.email}`} className="text-blue-700 hover:underline break-all">
                    {active.email}
                  </a>
                </p>
                <p className="flex items-center gap-2 text-slate-600">
                  <Phone className="w-4 h-4 text-slate-400" />
                  <a href={`tel:${active.contact_no}`} className="hover:underline">
                    {active.contact_no}
                  </a>
                </p>
                <p className="flex items-center gap-2 text-slate-600">
                  <School className="w-4 h-4 text-slate-400" />
                  {active.admission_class}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 text-sm">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Father&apos;s name</p>
                  <p className="text-slate-800 font-medium">{active.father_name}</p>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Mother&apos;s name</p>
                  <p className="text-slate-800 font-medium">{active.mother_name}</p>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" /> Present address
                  </p>
                  <p className="text-slate-700 leading-relaxed">{active.present_address}</p>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Previous school</p>
                  <p className="text-slate-700">{active.previous_school || '—'}</p>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> Received
                  </p>
                  <p className="text-slate-700">{formatDateTime(active.created_at)}</p>
                </div>
              </div>

              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">Status</p>
                <div className="flex flex-wrap gap-2">
                  {STATUSES.map((value) => (
                    <button
                      key={value}
                      type="button"
                      disabled={savingStatus || active.status === value}
                      onClick={() => updateStatus(active, value)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition ${
                        active.status === value
                          ? 'bg-slate-900 text-white'
                          : 'border border-slate-300 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {value}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-slate-200 p-4 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setDeleteTarget(active)}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-bold text-rose-700 hover:bg-rose-50"
              >
                <Trash2 className="w-4 h-4" />
                Delete
              </button>
              <a href={`mailto:${active.email}`} className={btn.primary}>
                <Mail className="w-4 h-4" />
                Reply by email
              </a>
            </div>
          </aside>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete this enquiry?"
        message="This will permanently remove the enquiry and cannot be undone."
        busy={busy}
        confirmLabel={busy ? 'Deleting…' : 'Delete'}
        onConfirm={runDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
