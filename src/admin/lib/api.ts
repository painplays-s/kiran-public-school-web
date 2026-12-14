import { request, ApiError } from '../../lib/api';

export { ApiError };

export interface ListResponse<T = Record<string, unknown>> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}

export type QueryParams = Record<string, string | number | boolean | undefined | null>;

function toQuery(params: QueryParams = {}): string {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === '') continue;
    search.set(key, String(value));
  }
  const str = search.toString();
  return str ? `?${str}` : '';
}

const json = (method: string, body?: unknown): RequestInit => ({
  method,
  body: body === undefined ? undefined : JSON.stringify(body),
});

export const adminApi = {
  list<T = Record<string, unknown>>(resource: string, params?: QueryParams) {
    return request<ListResponse<T>>(`/api/admin/${resource}${toQuery(params)}`);
  },
  async get<T = Record<string, unknown>>(resource: string, id: number | string): Promise<T> {
    const res = await request<{ data: T }>(`/api/admin/${resource}/${id}`);
    return res.data;
  },
  async create<T = Record<string, unknown>>(resource: string, body: unknown): Promise<T> {
    const res = await request<{ data: T }>(`/api/admin/${resource}`, json('POST', body));
    return res.data;
  },
  async update<T = Record<string, unknown>>(resource: string, id: number | string, body: unknown): Promise<T> {
    const res = await request<{ data: T }>(`/api/admin/${resource}/${id}`, json('PATCH', body));
    return res.data;
  },
  remove(resource: string, id: number | string) {
    return request<{ ok: boolean }>(`/api/admin/${resource}/${id}`, { method: 'DELETE' });
  },
  bulk(resource: string, action: 'delete' | 'activate' | 'deactivate', ids: number[]) {
    return request<{ ok: boolean; affected: number }>(`/api/admin/${resource}/bulk`, json('POST', { action, ids }));
  },
  move(resource: string, id: number, direction: 'up' | 'down') {
    return request<{ ok: boolean }>(`/api/admin/${resource}/move`, json('PATCH', { id, direction }));
  },
  exportUrl(resource: string, params?: QueryParams) {
    return `/api/admin/${resource}/export${toQuery(params)}`;
  },
  stats() {
    return request('/api/admin/stats');
  },
  async getSettings<T = Record<string, unknown>>(key: string): Promise<T> {
    const res = await request<{ data: T }>(`/api/admin/settings/${key}`);
    return res.data;
  },
  async saveSettings<T = Record<string, unknown>>(key: string, body: unknown): Promise<T> {
    const res = await request<{ data: T }>(`/api/admin/settings/${key}`, json('PUT', body));
    return res.data;
  },
  async upload(file: File, alt = ''): Promise<{ url: string; data: Record<string, unknown> }> {
    const form = new FormData();
    form.append('file', file);
    form.append('alt_text', alt);
    return request('/api/admin/upload', { method: 'POST', body: form });
  },
  async media(params?: QueryParams) {
    return request<ListResponse>(`/api/admin/media${toQuery(params)}`);
  },
  async updateMediaAlt(id: number, alt_text: string) {
    const res = await request<{ data: Record<string, unknown> }>(`/api/admin/media/${id}`, json('PATCH', { alt_text }));
    return res.data;
  },
  deleteMedia(id: number) {
    return request<{ ok: boolean }>(`/api/admin/media/${id}`, { method: 'DELETE' });
  },
  async login(username: string, password: string) {
    return request<{ user: { username: string } }>('/api/auth/login', json('POST', { username, password }));
  },
  logout() {
    return request<{ ok: boolean }>('/api/auth/logout', { method: 'POST' });
  },
  me() {
    return request<{ authenticated: boolean; user?: { username: string } }>('/api/auth/me');
  },
};
