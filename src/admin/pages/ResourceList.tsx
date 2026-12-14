import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowDown,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  Download,
  Inbox,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Trash2,
} from 'lucide-react';
import { adminApi } from '../lib/api';
import { getResourceConfig } from '../resources';
import { useAdminOptions } from '../lib/options';
import {
  btn,
  Card,
  ConfirmDialog,
  inputClass,
  PageHeader,
  resolveOptions,
  Spinner,
  StatusBadge,
  useToast,
} from '../components/ui';
import type { ColumnConfig } from '../types';

const PAGE_SIZE = 10;

function Cell({ column, row }: { column: ColumnConfig; row: Record<string, unknown> }) {
  const value = row[column.key];

  if (column.type === 'image') {
    return value ? (
      <img
        src={String(value)}
        alt=""
        className="w-10 h-10 rounded-lg object-cover border border-slate-200 bg-slate-50"
      />
    ) : (
      <div className="w-10 h-10 rounded-lg border border-dashed border-slate-300 bg-slate-50" />
    );
  }

  if (column.type === 'boolean') {
    if (column.key === 'is_active') return <StatusBadge active={Boolean(value)} />;
    return value ? (
      <span className="inline-flex px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[11px] font-bold">
        Yes
      </span>
    ) : (
      <span className="text-slate-300">—</span>
    );
  }

  return (
    <span className="text-slate-700 line-clamp-1">
      {value === null || value === undefined || value === '' ? '—' : String(value)}
    </span>
  );
}

function ResourceListInner({ resource }: { resource: string }) {
  const config = getResourceConfig(resource)!;
  const options = useAdminOptions();
  const toast = useToast();

  const [rows, setRows] = useState<Record<string, unknown>[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState(config.defaultSort?.key || '');
  const [dir, setDir] = useState<'asc' | 'desc'>(config.defaultSort?.dir || 'asc');
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState<number[]>([]);
  const [busy, setBusy] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [confirm, setConfirm] = useState<null | { mode: 'single'; id: number } | { mode: 'bulk' }>(null);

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
      .list(resource, {
        page,
        pageSize: PAGE_SIZE,
        search: search || undefined,
        sort: sort || undefined,
        dir,
        ...filters,
      })
      .then((result) => {
        if (!active) return;
        setRows(result.data as Record<string, unknown>[]);
        setTotal(result.total);
        setSelected([]);
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : 'Could not load records.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [resource, page, search, sort, dir, filters, reloadKey]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const hasActive = config.fields.some((field) => field.name === 'is_active');
  const allowCreate = config.allowCreate !== false;
  const allowDelete = config.allowDelete !== false;
  const allSelected = rows.length > 0 && rows.every((row) => selected.includes(Number(row.id)));

  const exportHref = useMemo(
    () =>
      adminApi.exportUrl(resource, {
        search: search || undefined,
        sort: sort || undefined,
        dir,
        ...filters,
      }),
    [resource, search, sort, dir, filters],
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

  const toggleAll = () => {
    setSelected(allSelected ? [] : rows.map((row) => Number(row.id)));
  };

  const toggleOne = (id: number) => {
    setSelected((current) =>
      current.includes(id) ? current.filter((value) => value !== id) : [...current, id],
    );
  };

  const setFilter = (key: string, value: string) => {
    setFilters((current) => ({ ...current, [key]: value }));
    setPage(1);
  };

  const clearFilters = () => {
    setSearchInput('');
    setSearch('');
    setFilters({});
    setSort(config.defaultSort?.key || '');
    setDir(config.defaultSort?.dir || 'asc');
    setPage(1);
  };

  const runDelete = async () => {
    if (!confirm) return;
    setBusy(true);
    try {
      if (confirm.mode === 'single') {
        await adminApi.remove(resource, confirm.id);
      } else {
        await adminApi.bulk(resource, 'delete', selected);
      }
      toast.push('Record deleted.');
      setConfirm(null);
      setSelected([]);
      reload();
    } catch (err) {
      toast.push(err instanceof Error ? err.message : 'Delete failed.', 'error');
    } finally {
      setBusy(false);
    }
  };

  const runBulkStatus = async (action: 'activate' | 'deactivate') => {
    setBusy(true);
    try {
      await adminApi.bulk(resource, action, selected);
      toast.push(action === 'activate' ? 'Records activated.' : 'Records deactivated.');
      setSelected([]);
      reload();
    } catch (err) {
      toast.push(err instanceof Error ? err.message : 'Update failed.', 'error');
    } finally {
      setBusy(false);
    }
  };

  const move = async (id: number, direction: 'up' | 'down') => {
    try {
      await adminApi.move(resource, id, direction);
      reload();
    } catch (err) {
      toast.push(err instanceof Error ? err.message : 'Could not reorder.', 'error');
    }
  };

  const filtersActive = Object.values(filters).some(Boolean) || Boolean(search);

  return (
    <div>
      <PageHeader
        title={config.label}
        description={config.description}
        actions={
          <>
            {config.exportCsv && (
              <a href={exportHref} className={btn.secondary} download>
                <Download className="w-4 h-4" />
                Export CSV
              </a>
            )}
            {allowCreate && (
              <Link to={`/admincms/${resource}/new`} className={btn.primary}>
                <Plus className="w-4 h-4" />
                New {config.singular.toLowerCase()}
              </Link>
            )}
          </>
        }
      />

      <Card className="overflow-hidden">
        <div className="flex flex-col gap-3 p-4 border-b border-slate-200 sm:flex-row sm:items-center">
          {config.searchable && (
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                value={searchInput}
                onChange={(event) => setSearchInput(event.target.value)}
                placeholder={config.searchPlaceholder || 'Search…'}
                className={`${inputClass} pl-9`}
              />
            </div>
          )}
          <div className="flex flex-wrap items-center gap-2">
            {config.filters?.map((filter) => {
              const value = filters[filter.key] || '';
              if (filter.type === 'boolean') {
                return (
                  <select
                    key={filter.key}
                    value={value}
                    onChange={(event) => setFilter(filter.key, event.target.value)}
                    className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500/60"
                  >
                    <option value="">All {filter.label.toLowerCase()}</option>
                    <option value="true">Yes</option>
                    <option value="false">No</option>
                  </select>
                );
              }
              if (filter.optionsFrom) {
                const opts = resolveOptions(
                  { name: filter.key, label: filter.label, type: 'select', optionsFrom: filter.optionsFrom },
                  options,
                );
                return (
                  <select
                    key={filter.key}
                    value={value}
                    onChange={(event) => setFilter(filter.key, event.target.value)}
                    className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500/60"
                  >
                    <option value="">All {filter.label.toLowerCase()}</option>
                    {opts.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                );
              }
              return (
                <input
                  key={filter.key}
                  value={value}
                  onChange={(event) => setFilter(filter.key, event.target.value)}
                  placeholder={filter.label}
                  className="w-32 rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/60"
                />
              );
            })}
            {filtersActive && (
              <button type="button" onClick={clearFilters} className={btn.ghost}>
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            )}
          </div>
        </div>

        {selected.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 border-b border-amber-200 bg-amber-50 px-4 py-2.5">
            <span className="text-sm font-bold text-amber-900">{selected.length} selected</span>
            <div className="ml-auto flex items-center gap-2">
              {hasActive && (
                <>
                  <button type="button" className={btn.ghost} onClick={() => runBulkStatus('activate')} disabled={busy}>
                    Activate
                  </button>
                  <button type="button" className={btn.ghost} onClick={() => runBulkStatus('deactivate')} disabled={busy}>
                    Deactivate
                  </button>
                </>
              )}
              {allowDelete && (
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-bold text-rose-700 hover:bg-rose-100"
                  onClick={() => setConfirm({ mode: 'bulk' })}
                  disabled={busy}
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              )}
              <button type="button" className={btn.ghost} onClick={() => setSelected([])}>
                Clear
              </button>
            </div>
          </div>
        )}

        {loading ? (
          <Spinner label="Loading records…" />
        ) : error ? (
          <div className="p-6 text-sm font-medium text-rose-700">{error}</div>
        ) : rows.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
            <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
              <Inbox className="w-6 h-6" />
            </div>
            <div>
              <p className="font-bold text-slate-800">No records found</p>
              <p className="text-sm text-slate-500">
                {filtersActive ? 'Try adjusting your search or filters.' : 'Create your first record to get started.'}
              </p>
            </div>
            {allowCreate && !filtersActive && (
              <Link to={`/admincms/${resource}/new`} className={btn.primary}>
                <Plus className="w-4 h-4" />
                New {config.singular.toLowerCase()}
              </Link>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-left text-[11px] uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="w-10 px-3 py-3">
                    <input
                      type="checkbox"
                      checked={allSelected}
                      onChange={toggleAll}
                      className="w-4 h-4 rounded border-slate-300 text-amber-500 focus:ring-amber-500"
                      aria-label="Select all"
                    />
                  </th>
                  {config.columns.map((column) => (
                    <th
                      key={column.key}
                      className={`px-4 py-3 font-bold ${
                        column.align === 'center' ? 'text-center' : column.align === 'right' ? 'text-right' : ''
                      }`}
                    >
                      {column.sortable ? (
                        <button
                          type="button"
                          onClick={() => toggleSort(column.key)}
                          className="inline-flex items-center gap-1 uppercase tracking-wider hover:text-slate-800"
                        >
                          {column.label}
                          {sort === column.key &&
                            (dir === 'asc' ? (
                              <ArrowUp className="w-3 h-3" />
                            ) : (
                              <ArrowDown className="w-3 h-3" />
                            ))}
                        </button>
                      ) : (
                        column.label
                      )}
                    </th>
                  ))}
                  <th className="px-4 py-3 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((row) => {
                  const id = Number(row.id);
                  return (
                    <tr key={id} className="hover:bg-slate-50/70">
                      <td className="px-3 py-2.5">
                        <input
                          type="checkbox"
                          checked={selected.includes(id)}
                          onChange={() => toggleOne(id)}
                          className="w-4 h-4 rounded border-slate-300 text-amber-500 focus:ring-amber-500"
                          aria-label="Select row"
                        />
                      </td>
                      {config.columns.map((column) => (
                        <td
                          key={column.key}
                          className={`px-4 py-2.5 ${
                            column.align === 'center' ? 'text-center' : column.align === 'right' ? 'text-right' : ''
                          }`}
                        >
                          <Cell column={column} row={row} />
                        </td>
                      ))}
                      <td className="px-4 py-2.5">
                        <div className="flex items-center justify-end gap-1">
                          {config.orderable && (
                            <>
                              <button
                                type="button"
                                onClick={() => move(id, 'up')}
                                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                                title="Move up"
                              >
                                <ArrowUp className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => move(id, 'down')}
                                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                                title="Move down"
                              >
                                <ArrowDown className="w-4 h-4" />
                              </button>
                            </>
                          )}
                          <Link
                            to={`/admincms/${resource}/${id}`}
                            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-blue-700"
                            title="Edit"
                          >
                            <Pencil className="w-4 h-4" />
                          </Link>
                          {allowDelete && (
                            <button
                              type="button"
                              onClick={() => setConfirm({ mode: 'single', id })}
                              className="p-1.5 rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <div className="flex flex-col gap-2 border-t border-slate-200 px-4 py-3 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-slate-500">
            {total === 0
              ? '0 records'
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
        open={Boolean(confirm)}
        title={confirm?.mode === 'bulk' ? `Delete ${selected.length} records?` : 'Delete this record?'}
        message="This action cannot be undone."
        busy={busy}
        confirmLabel={busy ? 'Deleting…' : 'Delete'}
        onConfirm={runDelete}
        onCancel={() => setConfirm(null)}
      />
    </div>
  );
}

export default function ResourceList() {
  const { resource } = useParams();
  const config = getResourceConfig(resource);

  if (!config) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <p className="font-bold text-slate-800">Unknown section</p>
        <p className="text-sm text-slate-500 mt-1">The requested admin section does not exist.</p>
        <Link to="/admincms" className={`${btn.primary} mt-4`}>
          Back to dashboard
        </Link>
      </div>
    );
  }

  return <ResourceListInner key={resource} resource={resource!} />;
}
