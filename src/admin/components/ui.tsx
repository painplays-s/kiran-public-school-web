import {
  createContext,
  useCallback,
  useContext,
  useId,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { AlertCircle, CheckCircle2, Loader2, Upload, X } from 'lucide-react';
import { adminApi } from '../lib/api';
import type { AdminOptions, FieldConfig, SelectOption } from '../types';

export const btn = {
  primary:
    'inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 text-slate-950 text-sm font-bold hover:bg-amber-400 disabled:opacity-50 disabled:pointer-events-none transition',
  secondary:
    'inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-700 text-sm font-semibold hover:bg-slate-50 disabled:opacity-50 transition',
  danger:
    'inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 text-white text-sm font-bold hover:bg-rose-500 disabled:opacity-50 transition',
  ghost:
    'inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-slate-600 text-sm font-semibold hover:bg-slate-100 transition',
};

export const inputClass =
  'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/60 focus:border-amber-400';

export function Spinner({ label }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-2 py-10 text-slate-500 text-sm">
      <Loader2 className="w-5 h-5 animate-spin" />
      {label || 'Loading…'}
    </div>
  );
}

export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">{title}</h1>
        {description && <p className="text-sm text-slate-500 mt-1 max-w-2xl">{description}</p>}
      </div>
      {actions && <div className="flex items-center gap-2 flex-wrap">{actions}</div>}
    </div>
  );
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`bg-white rounded-2xl border border-slate-200 shadow-sm ${className}`}>{children}</div>
  );
}

export function StatusBadge({ active }: { active: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold ${
        active ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'
      }`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${active ? 'bg-emerald-500' : 'bg-slate-400'}`} />
      {active ? 'Active' : 'Inactive'}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*                                    Toasts                                  */
/* -------------------------------------------------------------------------- */

type ToastType = 'success' | 'error' | 'info';
interface ToastItem {
  id: number;
  message: string;
  type: ToastType;
}

const ToastContext = createContext<{ push: (message: string, type?: ToastType) => void }>({
  push: () => {},
});

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);

  const push = useCallback((message: string, type: ToastType = 'success') => {
    const id = Date.now() + Math.random();
    setItems((current) => [...current, { id, message, type }]);
    window.setTimeout(() => {
      setItems((current) => current.filter((item) => item.id !== id));
    }, 4200);
  }, []);

  return (
    <ToastContext.Provider value={{ push }}>
      {children}
      <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2 w-[min(92vw,22rem)]">
        {items.map((item) => (
          <div
            key={item.id}
            className={`flex items-start gap-2.5 rounded-xl px-4 py-3 text-sm font-medium shadow-lg border ${
              item.type === 'error'
                ? 'bg-rose-50 border-rose-200 text-rose-800'
                : item.type === 'info'
                  ? 'bg-blue-50 border-blue-200 text-blue-800'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-800'
            }`}
          >
            {item.type === 'error' ? (
              <AlertCircle className="w-4.5 h-4.5 shrink-0 mt-0.5" />
            ) : (
              <CheckCircle2 className="w-4.5 h-4.5 shrink-0 mt-0.5" />
            )}
            <span className="flex-1">{item.message}</span>
            <button
              type="button"
              onClick={() => setItems((current) => current.filter((t) => t.id !== item.id))}
              className="opacity-60 hover:opacity-100"
              aria-label="Dismiss"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}

/* -------------------------------------------------------------------------- */
/*                                Confirm dialog                              */
/* -------------------------------------------------------------------------- */

export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = 'Delete',
  busy,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  busy?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close"
        onClick={onCancel}
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
      />
      <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        <h3 className="text-lg font-extrabold text-slate-900">{title}</h3>
        <p className="text-sm text-slate-600 mt-1.5">{message}</p>
        <div className="flex items-center justify-end gap-2 mt-6">
          <button type="button" className={btn.secondary} onClick={onCancel} disabled={busy}>
            Cancel
          </button>
          <button type="button" className={btn.danger} onClick={onConfirm} disabled={busy}>
            {busy && <Loader2 className="w-4 h-4 animate-spin" />}
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                Image upload                                */
/* -------------------------------------------------------------------------- */

function isImageUrl(value: string): boolean {
  return (
    value.startsWith('data:image') ||
    /\.(png|jpe?g|webp|gif|svg|avif)(\?|#|$)/i.test(value)
  );
}

export function ImageUpload({
  field,
  value,
  onChange,
}: {
  field: FieldConfig;
  value: unknown;
  onChange: (value: string) => void;
}) {
  const current = typeof value === 'string' ? value : '';
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const accept = field.type === 'image' ? 'image/*' : 'image/*,application/pdf';

  const handleFile = async (file: File) => {
    setUploading(true);
    setError('');
    try {
      const result = await adminApi.upload(file);
      onChange(result.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="flex items-start gap-3">
      <div className="w-20 h-20 shrink-0 rounded-xl border border-slate-200 bg-slate-50 overflow-hidden flex items-center justify-center text-slate-400">
        {current && isImageUrl(current) ? (
          <img src={current} alt="" className="w-full h-full object-cover" />
        ) : current ? (
          <a href={current} target="_blank" rel="noreferrer" className="text-[11px] font-semibold text-blue-700 px-2 text-center break-all">
            View file
          </a>
        ) : (
          <Upload className="w-6 h-6" />
        )}
      </div>
      <div className="flex-1 min-w-0 space-y-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            className={btn.secondary}
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
          >
            {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
            {uploading ? 'Uploading…' : 'Upload'}
          </button>
          {current && (
            <button type="button" className={btn.ghost} onClick={() => onChange('')}>
              Remove
            </button>
          )}
          <input
            ref={inputRef}
            type="file"
            accept={accept}
            className="hidden"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) handleFile(file);
              event.target.value = '';
            }}
          />
        </div>
        <input
          className={inputClass}
          value={current}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Paste a URL or upload a file"
        />
        {error && <p className="text-xs font-medium text-rose-600">{error}</p>}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                   Fields                                   */
/* -------------------------------------------------------------------------- */

export function resolveOptions(field: FieldConfig, options: AdminOptions): SelectOption[] {
  if (field.options) return field.options;
  if (field.optionsFrom === 'noticeCategories') {
    return options.noticeCategories.map((value) => ({ label: value, value }));
  }
  if (field.optionsFrom === 'galleryCategories') {
    return options.galleryCategories.map((value) => ({ label: value, value }));
  }
  return [];
}

export function AdminField({
  field,
  value,
  onChange,
  options,
}: {
  field: FieldConfig;
  value: unknown;
  onChange: (name: string, value: unknown) => void;
  options: AdminOptions;
}) {
  const id = useId();
  const set = (next: unknown) => onChange(field.name, next);

  if (field.type === 'checkbox') {
    return (
      <label className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm font-medium text-slate-700 cursor-pointer">
        <input
          id={id}
          type="checkbox"
          checked={Boolean(value)}
          onChange={(event) => set(event.target.checked)}
          className="w-4 h-4 rounded border-slate-300 text-amber-500 focus:ring-amber-500"
        />
        {field.label}
      </label>
    );
  }

  let control: ReactNode;
  switch (field.type) {
    case 'textarea':
      control = (
        <textarea
          id={id}
          rows={field.rows || 4}
          value={typeof value === 'string' ? value : value == null ? '' : String(value)}
          onChange={(event) => set(event.target.value)}
          placeholder={field.placeholder}
          maxLength={field.maxLength}
          className={inputClass}
        />
      );
      break;
    case 'select': {
      const opts = resolveOptions(field, options);
      const current = value == null ? '' : String(value);
      if (current && !opts.some((option) => option.value === current)) {
        opts.push({ label: current, value: current });
      }
      control = (
        <select
          id={id}
          value={current}
          onChange={(event) => set(event.target.value)}
          className={inputClass}
        >
          <option value="">{field.required ? 'Select…' : '— None —'}</option>
          {opts.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      );
      break;
    }
    case 'image':
    case 'file':
      control = <ImageUpload field={field} value={value} onChange={(next) => set(next)} />;
      break;
    case 'number':
      control = (
        <input
          id={id}
          type="number"
          value={value == null ? '' : String(value)}
          onChange={(event) => set(event.target.value)}
          placeholder={field.placeholder}
          className={inputClass}
        />
      );
      break;
    case 'date':
      control = (
        <input
          id={id}
          type="date"
          value={typeof value === 'string' ? value.slice(0, 10) : ''}
          onChange={(event) => set(event.target.value)}
          className={inputClass}
        />
      );
      break;
    case 'email':
    case 'tel':
    case 'text':
    default:
      control = (
        <input
          id={id}
          type={field.type === 'email' ? 'email' : field.type === 'tel' ? 'tel' : 'text'}
          value={typeof value === 'string' ? value : value == null ? '' : String(value)}
          onChange={(event) => set(event.target.value)}
          placeholder={field.placeholder}
          maxLength={field.maxLength}
          className={inputClass}
        />
      );
      break;
  }

  return (
    <div>
      <label htmlFor={id} className="block text-xs font-bold text-slate-700 mb-1.5">
        {field.label}
        {field.required && <span className="text-rose-500"> *</span>}
      </label>
      {control}
      {field.help && <p className="text-[11px] text-slate-500 mt-1">{field.help}</p>}
    </div>
  );
}
