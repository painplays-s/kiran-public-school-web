import type { SchoolInfo } from '../types';

type SocialKind = 'facebook' | 'instagram' | 'whatsapp';

function normalizeUrl(url: string): string {
  const v = (url || '').trim();
  if (!v) return '';
  if (/^(https?:\/\/|mailto:|tel:)/i.test(v)) return v;
  // Allow wa.me/... or domain-like values without protocol.
  return `https://${v.replace(/^\/+/, '')}`;
}

function Icon({ kind }: { kind: SocialKind }) {
  if (kind === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
        <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.92 3.78-3.92 1.1 0 2.24.2 2.24.2v2.47H15.2c-1.24 0-1.63.78-1.63 1.58v1.88h2.78l-.44 2.91h-2.34V20A10 10 0 0 0 22 12.06Z" />
      </svg>
    );
  }
  if (kind === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
        <path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9Zm10.25 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
      </svg>
    );
  }
  // WhatsApp
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.48 15.06L2.3 21.7l4.77-1.23A9.9 9.9 0 1 0 12.04 2Zm0 1.8a8.1 8.1 0 0 1 6.93 12.33l-.2.32.72 2.66-2.73-.7-.31.19A8.1 8.1 0 1 1 12.04 3.8Zm-3.2 3.55c-.2 0-.52.08-.8.38-.27.3-1.04 1.02-1.04 2.48 0 1.47 1.07 2.89 1.22 3.09.15.2 2.06 3.3 5.1 4.5.71.28 1.27.45 1.7.58.72.22 1.37.19 1.88.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.76-1.66-2.06-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.5-.5-.67-.5h-.28Z" />
    </svg>
  );
}

export function getSocialLinks(schoolInfo: SchoolInfo) {
  const items: Array<{ kind: SocialKind; label: string; href: string; className: string }> = [];
  const fb = normalizeUrl(schoolInfo.facebookUrl);
  const ig = normalizeUrl(schoolInfo.instagramUrl);
  const wa = normalizeUrl(schoolInfo.whatsappUrl);
  if (fb) items.push({ kind: 'facebook', label: 'Facebook', href: fb, className: 'hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2]' });
  if (ig) items.push({ kind: 'instagram', label: 'Instagram', href: ig, className: 'hover:bg-[#E1306C] hover:text-white hover:border-[#E1306C]' });
  if (wa) items.push({ kind: 'whatsapp', label: 'WhatsApp', href: wa, className: 'hover:bg-[#25D366] hover:text-white hover:border-[#25D366]' });
  return items;
}

export function SocialIconLinks({
  schoolInfo,
  variant = 'light',
  className = '',
}: {
  schoolInfo: SchoolInfo;
  variant?: 'light' | 'dark';
  className?: string;
}) {
  const links = getSocialLinks(schoolInfo);
  if (!links.length) return null;

  const base =
    variant === 'dark'
      ? 'bg-white/5 border-white/10 text-slate-200'
      : 'bg-white border-slate-200 text-slate-700';

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {links.map((item) => (
        <a
          key={item.kind}
          href={item.href}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={item.label}
          title={item.label}
          className={`inline-flex items-center justify-center w-10 h-10 rounded-xl border transition ${base} ${item.className}`}
        >
          <Icon kind={item.kind} />
        </a>
      ))}
    </div>
  );
}

export function FloatingSocialLinks({ schoolInfo }: { schoolInfo: SchoolInfo }) {
  const links = getSocialLinks(schoolInfo);
  if (!links.length) return null;

  return (
    <div className="fixed right-2 sm:right-4 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-2">
      {links.map((item) => (
        <a
          key={item.kind}
          href={item.href}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={item.label}
          title={item.label}
          className={`group flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white/95 backdrop-blur border border-slate-200 text-slate-700 shadow-md transition ${item.className}`}
        >
          <Icon kind={item.kind} />
          <span className="sr-only">{item.label}</span>
        </a>
      ))}
    </div>
  );
}
