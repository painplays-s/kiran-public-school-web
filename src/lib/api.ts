import type { SiteData } from '../types';

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export async function request<T = unknown>(path: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers || {});
  if (options.body && !(options.body instanceof FormData) && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const response = await fetch(path, {
    credentials: 'include',
    cache: 'no-store',
    ...options,
    headers,
  });

  const contentType = response.headers.get('content-type') || '';
  const payload = contentType.includes('application/json')
    ? await response.json().catch(() => ({}))
    : await response.text();

  if (!response.ok) {
    const message =
      (payload && typeof payload === 'object' && 'error' in payload && String((payload as { error: unknown }).error)) ||
      response.statusText ||
      'Request failed';
    throw new ApiError(message, response.status);
  }

  return payload as T;
}

export function getJSON<T = unknown>(path: string): Promise<T> {
  return request<T>(path, { method: 'GET' });
}

export function postJSON<T = unknown>(path: string, body: unknown): Promise<T> {
  return request<T>(path, { method: 'POST', body: JSON.stringify(body) });
}

export function fetchBootstrap(): Promise<Partial<SiteData>> {
  return getJSON<Partial<SiteData>>('/api/bootstrap');
}

export interface EnquiryPayload {
  student_name: string;
  father_name: string;
  mother_name: string;
  email: string;
  contact_no: string;
  admission_class: string;
  present_address: string;
  previous_school: string;
  website: string;
}

export function submitEnquiry(payload: EnquiryPayload): Promise<{ ok: boolean }> {
  return postJSON<{ ok: boolean }>('/api/enquiries', payload);
}
