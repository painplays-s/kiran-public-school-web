import { GalleryItem } from '../data/gallery';

export const CampusHeroIllustration = () => (
  <svg
    viewBox="0 0 640 460"
    className="w-full h-auto rounded-2xl shadow-xl border border-slate-200/80 bg-gradient-to-br from-slate-50 via-blue-50/60 to-amber-50/40"
    role="img"
    aria-label="Kiran Public School Campus Architecture Illustration"
  >
    <defs>
      <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#EFF6FF" />
        <stop offset="100%" stopColor="#DBEAFE" />
      </linearGradient>
      <linearGradient id="buildingMain" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="100%" stopColor="#F1F5F9" />
      </linearGradient>
      <linearGradient id="navyRoof" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#0F172A" />
        <stop offset="50%" stopColor="#1E3A8A" />
        <stop offset="100%" stopColor="#0F172A" />
      </linearGradient>
    </defs>

    <rect width="640" height="340" fill="url(#skyGrad)" />
    <circle cx="530" cy="82" r="38" fill="#FDE68A" opacity="0.75" />
    <circle cx="530" cy="82" r="24" fill="#F59E0B" opacity="0.35" />

    <g fill="#FFFFFF" opacity="0.85">
      <rect x="75" y="58" width="90" height="22" rx="11" />
      <circle cx="102" cy="56" r="15" />
      <circle cx="132" cy="54" r="18" />
      <rect x="275" y="42" width="76" height="18" rx="9" />
      <circle cx="305" cy="40" r="13" />
    </g>

    <path d="M0 325 Q180 305 340 322 T640 315 L640 460 L0 460 Z" fill="#DCFCE7" />
    <path d="M0 348 Q240 335 450 350 T640 342 L640 460 L0 460 Z" fill="#BBF7D0" />

    <path d="M275 340 L365 340 L415 460 L225 460 Z" fill="#E2E8F0" />
    <path d="M318 340 L322 340 L325 460 L315 460 Z" fill="#CBD5E1" />

    <rect x="82" y="185" width="135" height="155" rx="4" fill="url(#buildingMain)" stroke="#CBD5E1" strokeWidth="1.5" />
    <rect x="76" y="176" width="147" height="12" rx="3" fill="#1E3A8A" />
    {[0, 1, 2].map((row) =>
      [0, 1, 2].map((col) => (
        <rect
          key={`lw-${row}-${col}`}
          x={102 + col * 36}
          y={204 + row * 38}
          width="22"
          height="24"
          rx="3"
          fill="#93C5FD"
          stroke="#1E3A8A"
          strokeWidth="1"
        />
      ))
    )}

    <rect x="423" y="185" width="135" height="155" rx="4" fill="url(#buildingMain)" stroke="#CBD5E1" strokeWidth="1.5" />
    <rect x="417" y="176" width="147" height="12" rx="3" fill="#1E3A8A" />
    {[0, 1, 2].map((row) =>
      [0, 1, 2].map((col) => (
        <rect
          key={`rw-${row}-${col}`}
          x={443 + col * 36}
          y={204 + row * 38}
          width="22"
          height="24"
          rx="3"
          fill="#93C5FD"
          stroke="#1E3A8A"
          strokeWidth="1"
        />
      ))
    )}

    <rect x="210" y="138" width="220" height="202" rx="6" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
    <polygon points="198,138 320,86 442,138" fill="url(#navyRoof)" />
    <rect x="204" y="135" width="232" height="10" rx="2" fill="#D97706" />

    <circle cx="320" cy="116" r="14" fill="#FFFFFF" stroke="#D97706" strokeWidth="2.5" />
    <line x1="320" y1="116" x2="320" y2="108" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
    <line x1="320" y1="116" x2="326" y2="116" stroke="#D97706" strokeWidth="2" strokeLinecap="round" />

    {[0, 1].map((row) =>
      [0, 1, 2, 3].map((col) => (
        <rect
          key={`cw-${row}-${col}`}
          x={234 + col * 46}
          y={164 + row * 44}
          width="28"
          height="28"
          rx="4"
          fill="#DBEAFE"
          stroke="#1E3A8A"
          strokeWidth="1.2"
        />
      ))
    )}

    <rect x="278" y="256" width="84" height="84" rx="4" fill="#EFF6FF" stroke="#1E3A8A" strokeWidth="1.5" />
    <rect x="272" y="250" width="96" height="8" rx="2" fill="#D97706" />
    <rect x="302" y="278" width="36" height="62" rx="3" fill="#1E3A8A" />
    <line x1="320" y1="278" x2="320" y2="340" stroke="#93C5FD" strokeWidth="1.5" />

    <line x1="175" y1="245" x2="175" y2="345" stroke="#475569" strokeWidth="3" />
    <path d="M175 248 L208 256 L175 266 Z" fill="#D97706" />

    {[42, 588].map((tx, idx) => (
      <g key={idx}>
        <rect x={tx + 12} y="310" width="8" height="35" fill="#78350F" />
        <circle cx={tx + 16} cy="296" r="24" fill="#15803D" />
        <circle cx={tx + 6} cy="304" r="17" fill="#16A34A" />
        <circle cx={tx + 26} cy="304" r="17" fill="#22C55E" />
      </g>
    ))}

    <g transform="translate(24, 378)">
      <rect width="235" height="58" rx="12" fill="#0F172A" opacity="0.94" />
      <circle cx="28" cy="29" r="14" fill="#D97706" />
      <text x="52" y="25" fill="#F8FAFC" fontSize="12" fontWeight="700" fontFamily="sans-serif">
        100% CBSE Board Results
      </text>
      <text x="52" y="42" fill="#94A3B8" fontSize="10.5" fontFamily="sans-serif">
        Smart Campus • Holistic Excellence
      </text>
    </g>
  </svg>
);

export const GalleryArtwork = ({ item }: { item: GalleryItem }) => (
  <svg
    viewBox="0 0 480 300"
    className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105"
    role="img"
    aria-label={item.title}
  >
    <defs>
      <linearGradient id={`galGrad-${item.id}`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor={item.accent} />
        <stop offset="100%" stopColor={item.secondary} />
      </linearGradient>
    </defs>
    <rect width="480" height="300" fill={`url(#galGrad-${item.id})`} />
    <circle cx="400" cy="60" r="95" fill="#FFFFFF" opacity="0.08" />
    <circle cx="80" cy="250" r="110" fill="#FFFFFF" opacity="0.07" />
    <rect x="44" y="54" width="392" height="192" rx="16" fill="#FFFFFF" opacity="0.12" stroke="#FFFFFF" strokeOpacity="0.25" />
    <rect x="74" y="88" width="120" height="12" rx="6" fill="#FDE68A" />
    <rect x="74" y="114" width="260" height="18" rx="6" fill="#FFFFFF" opacity="0.9" />
    <rect x="74" y="142" width="210" height="12" rx="6" fill="#FFFFFF" opacity="0.65" />
    <rect x="74" y="182" width="110" height="32" rx="8" fill="#0F172A" opacity="0.55" />
    <text x="92" y="202" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily="sans-serif">
      {item.tag}
    </text>
  </svg>
);
