import { useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  FileText,
  FolderOpen,
  Image as ImageIcon,
  Loader2,
  Pencil,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { adminApi } from '../lib/api';
import {
  btn,
  Card,
  ConfirmDialog,
  inputClass,
  PageHeader,
  Spinner,
  useToast,
} from '../components/ui';

const PAGE_SIZE = 24;

interface MediaItem {
  id: number;
  filename: string;
  url: string;
  mime: string;
  size_bytes: number;
  alt_text: string | null;
  created_at: string;
}

function formatSize(bytes: number): string {
  if (!bytes) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const index = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024)));
  return `${(bytes / 1024 ** index).toFixed(index === 0 ? 0 : 1)} ${units[index]}`;
}

export default function MediaLibrary() {
  const toast = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [items, setItems] = useState<MediaItem[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [uploading, setUploading] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [altValue, setAltValue] = useState('');
  const [savingAlt, setSavingAlt] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<MediaItem | null>(null);
  const [busy, setBusy] = useState(false);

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
    let active = true;
    setLoading(true);
    setError('');
    adminApi
      .media({ page, pageSize: PAGE_SIZE, search: search || undefined })
      .then((result) => {
        if (!active) return;
        setItems(result.data as unknown as MediaItem[]);
        setTotal(result.total);
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : 'Could not load media.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [page, search, reloadKey]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    let uploaded = 0;
    let failed = 0;
    for (const file of Array.from(files)) {
      try {
        await adminApi.upload(file);
        uploaded += 1;
      } catch {
        failed += 1;
      }
    }
    setUploading(false);
    if (uploaded) {
      toast.push(`${uploaded} file${uploaded > 1 ? 's' : ''} uploaded.`);
      setPage(1);
      reload();
    }
    if (failed) toast.push(`${failed} file${failed > 1 ? 's' : ''} failed.`, 'error');
  };

  const copyUrl = async (item: MediaItem) => {
    const absolute = new URL(item.url, window.location.origin).href;
    try {
      await navigator.clipboard.writeText(absolute);
      toast.push('URL copied to clipboard.');
    } catch {
      toast.push('Could not copy URL.', 'error');
    }
  };

  const startEditAlt = (item: MediaItem) => {
    setEditingId(item.id);
    setAltValue(item.alt_text || '');
  };

  const saveAlt = async (item: MediaItem) => {
    setSavingAlt(true);
    try {
      await adminApi.updateMediaAlt(item.id, altValue);
      setItems((current) =>
        current.map((row) => (row.id === item.id ? { ...row, alt_text: altValue } : row)),
      );
      setEditingId(null);
      toast.push('Alt text saved.');
    } catch (err) {
      toast.push(err instanceof Error ? err.message : 'Could not save alt text.', 'error');
    } finally {
      setSavingAlt(false);
    }
  };

  const runDelete = async () => {
    if (!deleteTarget) return;
    setBusy(true);
    try {
      await adminApi.deleteMedia(deleteTarget.id);
      toast.push('Media deleted.');
      setDeleteTarget(null);
      reload();
    } catch (err) {
      toast.push(err instanceof Error ? err.message : 'Could not delete media.', 'error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <PageHeader
        title="Media Library"
        description="Upload and manage images and PDFs used across notices, gallery, and faculty."
        actions={
          <>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*,application/pdf"
              className="hidden"
              onChange={(event) => {
                void handleFiles(event.target.files);
                event.target.value = '';
              }}
            />
            <button
              type="button"
              className={btn.primary}
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
            >
              {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
              {uploading ? 'Uploading…' : 'Upload files'}
            </button>
          </>
        }
      />

      <Card className="overflow-hidden">
        <div className="flex items-center gap-3 p-4 border-b border-slate-200">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Search by filename or alt text…"
              className={`${inputClass} pl-9`}
            />
          </div>
          <span className="text-xs font-semibold text-slate-500 hidden sm:inline">{total} files</span>
        </div>

        {loading ? (
          <Spinner label="Loading media…" />
        ) : error ? (
          <div className="p-6 text-sm font-medium text-rose-700">{error}</div>
        ) : items.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
            <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
              <FolderOpen className="w-6 h-6" />
            </div>
            <div>
              <p className="font-bold text-slate-800">No media yet</p>
              <p className="text-sm text-slate-500">Upload images or PDFs to use in your content.</p>
            </div>
            <button type="button" className={btn.primary} onClick={() => fileInputRef.current?.click()}>
              <Upload className="w-4 h-4" />
              Upload files
            </button>
          </div>
        ) : (
          <div className="grid gap-4 p-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
            {items.map((item) => {
              const isImage = item.mime.startsWith('image/');
              return (
                <div key={item.id} className="rounded-xl border border-slate-200 overflow-hidden bg-white">
                  <div className="aspect-square bg-slate-50 flex items-center justify-center overflow-hidden">
                    {isImage ? (
                      <img src={item.url} alt={item.alt_text || item.filename} className="w-full h-full object-cover" />
                    ) : (
                      <div className="text-center text-slate-400">
                        <FileText className="w-8 h-8 mx-auto" />
                        <p className="text-[10px] font-bold mt-1">PDF</p>
                      </div>
                    )}
                  </div>
                  <div className="p-3 space-y-2">
                    <p className="text-xs font-bold text-slate-800 truncate" title={item.filename}>
                      {item.filename}
                    </p>
                    <p className="text-[11px] text-slate-500 flex items-center gap-1">
                      {isImage ? <ImageIcon className="w-3 h-3" /> : <FileText className="w-3 h-3" />}
                      {formatSize(item.size_bytes)}
                    </p>

                    {editingId === item.id ? (
                      <div className="space-y-1.5">
                        <input
                          value={altValue}
                          onChange={(event) => setAltValue(event.target.value)}
                          placeholder="Alt text"
                          className="w-full rounded-lg border border-slate-300 px-2 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500/60"
                          autoFocus
                        />
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => saveAlt(item)}
                            disabled={savingAlt}
                            className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2 py-1 text-[11px] font-bold text-white hover:bg-emerald-500"
                          >
                            {savingAlt ? <Loader2 className="w-3 h-3 animate-spin" /> : <Check className="w-3 h-3" />}
                            Save
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingId(null)}
                            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-bold text-slate-500 hover:bg-slate-100"
                          >
                            <X className="w-3 h-3" /> Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="text-[11px] text-slate-500 line-clamp-1">
                        {item.alt_text || 'No alt text'}
                      </p>
                    )}

                    <div className="flex items-center gap-1 pt-1 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => copyUrl(item)}
                        className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                        title="Copy URL"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => startEditAlt(item)}
                        className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-blue-700"
                        title="Edit alt text"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="ml-auto text-[11px] font-bold text-blue-700 hover:underline"
                      >
                        Open
                      </a>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(item)}
                        className="p-1.5 rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="flex flex-col gap-2 border-t border-slate-200 px-4 py-3 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-slate-500">
            {total === 0
              ? '0 files'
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

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete this media file?"
        message="The file will be removed from the server. Content still referencing it will show a broken link."
        busy={busy}
        confirmLabel={busy ? 'Deleting…' : 'Delete'}
        onConfirm={runDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
