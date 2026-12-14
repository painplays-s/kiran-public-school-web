import { useEffect, useState, type FormEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ExternalLink, Loader2, Save } from 'lucide-react';
import { adminApi } from '../lib/api';
import { useAdminOptions } from '../lib/options';
import { PRINCIPAL_FIELDS, SCHOOL_FIELDS } from '../resources';
import { AdminField, btn, Card, PageHeader, Spinner, useToast } from '../components/ui';
import type { FieldConfig } from '../types';

interface SettingsMeta {
  title: string;
  description: string;
  fields: FieldConfig[];
  viewHref: string;
}

const SETTINGS_META: Record<string, SettingsMeta> = {
  school: {
    title: 'School Information',
    description: 'Core contact details, branding, social links, and header banner settings used across the website.',
    fields: SCHOOL_FIELDS,
    viewHref: '/contact',
  },
  principal: {
    title: "Principal's Message",
    description: 'The quote and message shown on the home and about pages.',
    fields: PRINCIPAL_FIELDS,
    viewHref: '/about',
  },
};

function normalizeValue(field: FieldConfig, raw: unknown): unknown {
  if (field.type === 'checkbox') {
    if (typeof raw === 'boolean') return raw;
    if (typeof raw === 'number') return raw === 1;
    const value = String(raw ?? '').trim().toLowerCase();
    return value === '1' || value === 'true' || value === 'yes';
  }
  if (raw === null || raw === undefined) return '';
  return String(raw);
}

function buildInitial(fields: FieldConfig[], row: Record<string, unknown>): Record<string, unknown> {
  const values: Record<string, unknown> = {};
  for (const field of fields) {
    values[field.name] = normalizeValue(field, row[field.name]);
  }
  return values;
}

function SingletonInner({ settingKey, meta }: { settingKey: string; meta: SettingsMeta }) {
  const toast = useToast();
  const options = useAdminOptions();
  const [values, setValues] = useState<Record<string, unknown>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    adminApi
      .getSettings<Record<string, unknown>>(settingKey)
      .then((row) => {
        if (active) setValues(buildInitial(meta.fields, row || {}));
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : 'Could not load settings.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [settingKey, meta.fields]);

  const handleChange = (name: string, value: unknown) => {
    setValues((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (saving) return;

    const missing = meta.fields
      .filter((field) => field.required && String(values[field.name] ?? '').trim() === '')
      .map((field) => field.label);
    if (missing.length) {
      toast.push(`Please fill: ${missing.join(', ')}`, 'error');
      return;
    }

    setSaving(true);
    try {
      const payload: Record<string, unknown> = {};
      for (const field of meta.fields) {
        const v = values[field.name];
        payload[field.name] = field.type === 'checkbox' ? Boolean(v) : String(v ?? '');
      }
      await adminApi.saveSettings(settingKey, payload);
      toast.push('Settings saved.');
    } catch (err) {
      toast.push(err instanceof Error ? err.message : 'Could not save settings.', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <PageHeader
        title={meta.title}
        description={meta.description}
        actions={
          <>
            <Link to={meta.viewHref} target="_blank" className={btn.secondary}>
              <ExternalLink className="w-4 h-4" />
              View page
            </Link>
            <button type="submit" form="singleton-form" className={btn.primary} disabled={saving || loading}>
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              {saving ? 'Saving...' : 'Save changes'}
            </button>
          </>
        }
      />

      {loading ? (
        <Spinner label="Loading settings..." />
      ) : error ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm font-medium text-rose-700">
          {error}
        </div>
      ) : (
        <Card className="p-5 sm:p-6">
          <form id="singleton-form" onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
            {meta.fields.map((field) => (
              <div key={field.name} className={field.full ? 'sm:col-span-2' : ''}>
                <AdminField
                  field={field}
                  value={values[field.name]}
                  onChange={handleChange}
                  options={options}
                />
              </div>
            ))}
          </form>
          <p className="mt-5 text-[11px] text-slate-400 border-t border-slate-100 pt-3">
            Changes are published to the website immediately after saving.
          </p>
        </Card>
      )}
    </div>
  );
}

export default function SingletonForm() {
  const { key } = useParams();
  const meta = key ? SETTINGS_META[key] : undefined;

  if (!meta) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <p className="font-bold text-slate-800">Unknown settings group</p>
        <Link to="/admincms" className={`${btn.primary} mt-4`}>
          Back to dashboard
        </Link>
      </div>
    );
  }

  return <SingletonInner key={key} settingKey={key!} meta={meta} />;
}
