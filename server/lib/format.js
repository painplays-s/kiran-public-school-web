const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

/** Format an ISO date (YYYY-MM-DD) as "Dec 01, 2026" without timezone drift. */
export function formatNoticeDate(value) {
  if (!value) return '';
  const str = String(value).slice(0, 10);
  const [year, month, day] = str.split('-');
  if (!year || !month || !day) return String(value);
  const monthLabel = MONTHS[Number(month) - 1] || month;
  return `${monthLabel} ${day}, ${year}`;
}

export function toBool(value) {
  return value === true || value === 1 || value === '1' || value === 'true';
}

export function parseId(value) {
  const n = Number.parseInt(value, 10);
  return Number.isFinite(n) ? n : null;
}
