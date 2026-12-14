import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Loader2, Save } from 'lucide-react';
import { adminApi } from '../lib/api';
import { getResourceConfig } from '../resources';
import { useAdminOptions } from '../lib/options';
import { AdminField, btn, Card, PageHeader, Spinner, useToast } from '../components/ui';
import type { FieldConfig } from '../types';

function initialValues(fields: FieldConfig[]): Record<string, unknown> {
  const values: Record<string, unknown> = {};
  for (const field of fields) {
    if (field.type === 'checkbox') {
      values[field.name] = field.name === 'is_active';
    } else if (field.type === 'number') {
      values[field.name] = field.name === 'display_order' ? 0 : '';
    } else {
      values[field.name] = '';
    }
  }
  return values;
}

function normalizeRow(fields: FieldConfig[], row: Record<string, unknown>): Record<string, unknown> {
  const values = initialValues(fields);
  for (const field of fields) {
    const raw = row[field.name];
    if (field.type === 'checkbox') {
      values[field.name] = Boolean(raw);
    } else {
      values[field.name] = raw === null || raw === undefined ? '' : raw;
    }
  }
  return values;
}

function buildPayload(fields: FieldConfig[], values: Record<string, unknown>): Record<string, unknown> {
  const payload: Record<string, unknown> = {};
  for (const field of fields) {
    const raw = values[field.name];
    if (field.type === 'checkbox') {
      payload[field.name] = Boolean(raw);
    } else if (field.type === 'number') {
      payload[field.name] = raw === '' || raw === null || raw === undefined ? null : Number(raw);
    } else {
      payload[field.name] = raw === null || raw === undefined ? '' : String(raw);
    }
  }
  return payload;
}

function ResourceFormInner({ resource, id }: { resource: string; id?: string }) {
  const config = getResourceConfig(resource)!;
  const isNew = !id;
  const navigate = useNavigate();
  const toast = useToast();
  const options = useAdminOptions();

  const [values, setValues] = useState<Record<string, unknown>>(() => initialValues(config.fields));
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isNew || !id) return;
    let active = true;
    setLoading(true);
    setError('');
    adminApi
      .get<Record<string, unknown>>(resource, id)
      .then((row) => {
        if (active) setValues(normalizeRow(config.fields, row));
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : 'Could not load record.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [resource, id, isNew, config.fields]);

  const handleChange = (name: string, value: unknown) => {
    setValues((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (saving) return;

    const missing = config.fields
      .filter((field) => field.required && String(values[field.name] ?? '').trim() === '')
      .map((field) => field.label);

    if (missing.length) {
      toast.push(`Please fill: ${missing.join(', ')}`, 'error');
      return;
    }

    setSaving(true);
    try {
      const payload = buildPayload(config.fields, values);
      if (isNew) {
        await adminApi.create(resource, payload);
      } else {
        await adminApi.update(resource, id!, payload);
      }
      toast.push(`${config.singular} saved.`);
      void options.reload();
      navigate(`/admincms/${resource}`);
    } catch (err) {
      toast.push(err instanceof Error ? err.message : 'Could not save record.', 'error');
      setSaving(false);
    }
  };

  const title = `${isNew ? 'New' : 'Edit'} ${config.singular.toLowerCase()}`;

  return (
    <div>
      <PageHeader
        title={title}
        description={config.description}
        actions={
          <>
            <Link to={`/admincms/${resource}`} className={btn.secondary}>
              <ArrowLeft className="w-4 h-4" />
              Cancel
            </Link>
            <button type="submit" form="resource-form" className={btn.primary} disabled={saving || loading}>
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              {saving ? 'Saving…' : 'Save'}
            </button>
          </>
        }
      />

      {loading ? (
        <Spinner label="Loading record…" />
      ) : error ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm font-medium text-rose-700">
          {error}
        </div>
      ) : (
        <Card className="p-5 sm:p-6">
          <form id="resource-form" onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
            {config.fields.map((field) => (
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
          {!isNew && (
            <p className="mt-5 text-[11px] text-slate-400 border-t border-slate-100 pt-3">
              Record #{id} · Last saved changes are live on the website immediately.
            </p>
          )}
        </Card>
      )}
    </div>
  );
}

export default function ResourceForm() {
  const { resource, id } = useParams();
  const config = getResourceConfig(resource);

  if (!config) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <p className="font-bold text-slate-800">Unknown section</p>
        <Link to="/admincms" className={`${btn.primary} mt-4`}>
          Back to dashboard
        </Link>
      </div>
    );
  }

  return <ResourceFormInner key={`${resource}:${id ?? 'new'}`} resource={resource!} id={id} />;
}
