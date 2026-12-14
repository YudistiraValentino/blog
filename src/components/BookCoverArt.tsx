import type { WeekEntry } from '../types';
import { PUBLISHING_PALETTE, toRoman } from './bookPalette';

interface BookCoverArtProps {
  week: WeekEntry;
  compact?: boolean;
}

function CoverMotif({ weekNum, color }: { weekNum: number; color: string }) {
  switch (weekNum) {
    case 1:
      return (
        <g stroke={color} fill="none" strokeWidth="1.25">
          <circle cx="60" cy="54" r="34" opacity="0.45" />
          <circle cx="60" cy="54" r="22" opacity="0.7" />
          <circle cx="60" cy="54" r="8" fill={color} fillOpacity="0.2" />
          <line x1="60" y1="12" x2="60" y2="96" opacity="0.6" />
          <line x1="18" y1="54" x2="102" y2="54" opacity="0.6" />
          <path d="M60 20 L65 54 L60 88 L55 54 Z" fill={color} fillOpacity="0.22" />
        </g>
      );
    case 2:
      return (
        <g stroke={color} fill="none" strokeWidth="1.15">
          <polygon points="60,16 94,36 94,72 60,92 26,72 26,36" opacity="0.45" />
          <polygon points="60,28 82,41 82,67 60,80 38,67 38,41" opacity="0.7" />
          <line x1="60" y1="16" x2="60" y2="92" opacity="0.4" />
          <line x1="26" y1="36" x2="94" y2="72" opacity="0.4" />
          <line x1="94" y1="36" x2="26" y2="72" opacity="0.4" />
          <circle cx="60" cy="54" r="4" fill={color} />
        </g>
      );
    case 3:
      return (
        <g stroke={color} fill="none" strokeWidth="1.25">
          <path d="M26 32 V20 H38 M82 20 H94 V32 M94 76 V88 H82 M38 88 H26 V76" strokeWidth="1.6" />
          <line x1="20" y1="54" x2="100" y2="54" strokeWidth="1.6" />
          <line x1="36" y1="36" x2="84" y2="36" opacity="0.55" />
          <line x1="36" y1="45" x2="72" y2="45" opacity="0.55" />
          <line x1="36" y1="64" x2="80" y2="64" opacity="0.55" />
          <line x1="36" y1="73" x2="66" y2="73" opacity="0.55" />
        </g>
      );
    case 4:
      return (
        <g stroke={color} fill="none" strokeWidth="1.25">
          <rect x="42" y="16" width="36" height="20" />
          <rect x="18" y="62" width="34" height="22" />
          <rect x="68" y="62" width="34" height="22" />
          <path d="M60 36 V50 H35 V62 M60 50 H85 V62" />
          <line x1="42" y1="24" x2="78" y2="24" opacity="0.55" />
        </g>
      );
    case 5:
      return (
        <g stroke={color} fill={color} strokeWidth="1">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => {
            const w = 18 + i * 11;
            return (
              <rect
                key={i}
                x={60 - w / 2}
                y={17 + i * 10.5}
                width={w}
                height={6}
                fillOpacity={0.14 + i * 0.08}
              />
            );
          })}
        </g>
      );
    case 6:
      return (
        <g stroke={color} fill="none" strokeWidth="1.3">
          <circle cx="52" cy="48" r="24" />
          <circle cx="52" cy="48" r="14" strokeDasharray="3 3" opacity="0.7" />
          <line x1="70" y1="66" x2="92" y2="88" strokeWidth="2.2" />
          <circle cx="52" cy="48" r="3.5" fill={color} />
        </g>
      );
    case 7:
      return (
        <g stroke={color} fill="none" strokeWidth="1.3">
          <circle cx="44" cy="54" r="26" />
          <circle cx="76" cy="54" r="26" />
          <path d="M60 32 V76" strokeDasharray="2 3" opacity="0.7" />
          <circle cx="60" cy="54" r="4" fill={color} />
        </g>
      );
    case 8:
      return (
        <g stroke={color} fill="none" strokeWidth="1.25">
          <rect x="20" y="20" width="34" height="68" />
          <rect x="66" y="20" width="34" height="68" />
          <line x1="27" y1="34" x2="47" y2="34" opacity="0.6" />
          <line x1="27" y1="44" x2="47" y2="44" />
          <line x1="27" y1="54" x2="44" y2="54" opacity="0.6" />
          <line x1="73" y1="34" x2="93" y2="34" opacity="0.6" />
          <rect x="72" y="40" width="22" height="8" fill={color} fillOpacity="0.25" stroke="none" />
          <line x1="73" y1="54" x2="90" y2="54" opacity="0.6" />
          <path d="M54 44 H66" strokeWidth="1.5" />
        </g>
      );
    case 9:
      return (
        <g stroke={color} fill="none" strokeWidth="1.2">
          <line x1="60" y1="54" x2="30" y2="28" opacity="0.65" />
          <line x1="60" y1="54" x2="92" y2="32" opacity="0.65" />
          <line x1="60" y1="54" x2="26" y2="74" opacity="0.65" />
          <line x1="60" y1="54" x2="88" y2="78" opacity="0.65" />
          <line x1="30" y1="28" x2="92" y2="32" opacity="0.3" />
          <line x1="26" y1="74" x2="88" y2="78" opacity="0.3" />
          <circle cx="60" cy="54" r="9" fill={color} fillOpacity="0.24" />
          <circle cx="30" cy="28" r="5" fill={color} />
          <circle cx="92" cy="32" r="5" fill={color} />
          <circle cx="26" cy="74" r="4.5" fill={color} />
          <circle cx="88" cy="78" r="5.5" fill={color} />
        </g>
      );
    case 10:
      return (
        <g stroke={color} fill="none" strokeWidth="1.25">
          <rect x="22" y="20" width="34" height="30" />
          <rect x="64" y="20" width="34" height="30" fill={color} fillOpacity="0.16" />
          <rect x="22" y="58" width="34" height="30" fill={color} fillOpacity="0.16" />
          <rect x="64" y="58" width="34" height="30" />
        </g>
      );
    case 11:
      return (
        <g stroke={color} fill="none" strokeWidth="1.25">
          <ellipse cx="60" cy="54" rx="42" ry="26" opacity="0.35" />
          <path d="M22 50 Q38 38 54 50 T88 48" strokeWidth="1.6" />
          <path d="M26 62 Q44 52 62 62 T96 58" opacity="0.7" />
          <circle cx="42" cy="48" r="3" fill={color} />
          <circle cx="62" cy="54" r="3.5" fill={color} />
          <circle cx="82" cy="50" r="2.8" fill={color} />
        </g>
      );
    case 12:
      return (
        <g stroke={color} fill="none" strokeWidth="1.25">
          <circle cx="60" cy="54" r="32" strokeDasharray="4 4" opacity="0.6" />
          <circle cx="60" cy="54" r="18" />
          <path d="M51 54 L57 60 L71 46" strokeWidth="2" />
          <line x1="60" y1="14" x2="60" y2="24" />
          <line x1="60" y1="84" x2="60" y2="94" />
          <line x1="20" y1="54" x2="30" y2="54" />
          <line x1="90" y1="54" x2="100" y2="54" />
        </g>
      );
    case 13:
      return (
        <g stroke={color} fill="none" strokeWidth="1.2">
          {[-16, -8, 0, 8, 16].map((offset, idx) => (
            <path
              key={idx}
              d={`M18 ${54 + offset} Q39 ${32 + offset} 60 ${54 + offset} T102 ${54 + offset}`}
              opacity={idx === 2 ? 1 : 0.45}
              strokeWidth={idx === 2 ? 1.8 : 1}
            />
          ))}
          <circle cx="60" cy="54" r="4.5" fill={color} />
        </g>
      );
    case 14:
      return (
        <g stroke={color} fill="none" strokeWidth="1.3">
          <path d="M36 20 H84 V88 L60 72 L36 88 Z" fill={color} fillOpacity="0.14" />
          <circle cx="60" cy="46" r="12" strokeDasharray="52 14" />
          <path d="M68 38 L71 45 L64 46" />
        </g>
      );
    case 15:
      return (
        <g stroke={color} fill="none" strokeWidth="1.3">
          <path
            d="M60 16 L90 28 V52 C90 71 76 84 60 92 C44 84 30 71 30 52 V28 Z"
            fill={color}
            fillOpacity="0.14"
          />
          <path d="M60 26 L80 34 V51 C80 65 71 75 60 81 C49 75 40 65 40 51 V34 Z" opacity="0.65" />
          <circle cx="60" cy="52" r="4" fill={color} />
        </g>
      );
    case 16:
      return (
        <g stroke={color} fill="none" strokeWidth="1.2">
          <rect x="20" y="22" width="80" height="64" />
          <line x1="20" y1="38" x2="100" y2="38" />
          <line x1="20" y1="54" x2="100" y2="54" opacity="0.6" />
          <line x1="20" y1="70" x2="100" y2="70" opacity="0.6" />
          <line x1="48" y1="22" x2="48" y2="86" />
          <line x1="74" y1="22" x2="74" y2="86" opacity="0.6" />
          <rect x="48" y="38" width="26" height="16" fill={color} fillOpacity="0.22" stroke="none" />
        </g>
      );
    case 17:
      return (
        <g stroke={color} fill="none" strokeWidth="1.3">
          <path d="M24 86 V50 A36 36 0 0 1 96 50 V86" opacity="0.45" />
          <path d="M35 86 V52 A25 25 0 0 1 85 52 V86" opacity="0.72" />
          <path d="M46 86 V54 A14 14 0 0 1 74 54 V86" fill={color} fillOpacity="0.18" />
          <line x1="18" y1="86" x2="102" y2="86" />
        </g>
      );
    case 18:
      return (
        <g stroke={color} fill="none" strokeWidth="1.3">
          <line x1="60" y1="20" x2="60" y2="86" />
          <line x1="44" y1="86" x2="76" y2="86" strokeWidth="1.8" />
          <line x1="26" y1="34" x2="94" y2="34" strokeWidth="1.5" />
          <path d="M26 34 L18 56 H34 Z" fill={color} fillOpacity="0.16" />
          <path d="M94 34 L86 56 H102 Z" fill={color} fillOpacity="0.16" />
          <circle cx="60" cy="24" r="3" fill={color} />
        </g>
      );
    default:
      return (
        <g stroke={color} fill="none" strokeWidth="1.4">
          <rect x="24" y="38" width="32" height="32" rx="16" />
          <rect x="44" y="38" width="32" height="32" rx="16" fill={color} fillOpacity="0.14" />
          <rect x="64" y="38" width="32" height="32" rx="16" />
          <line x1="20" y1="22" x2="100" y2="22" opacity="0.45" />
          <line x1="20" y1="86" x2="100" y2="86" opacity="0.45" />
        </g>
      );
  }
}

export function BookCoverArt({ week, compact = false }: BookCoverArtProps) {
  const palette = PUBLISHING_PALETTE[week.theme];

  return (
    <div
      className="book-cloth-grain relative flex h-full w-full flex-col justify-between overflow-hidden select-none"
      style={{
        background: `linear-gradient(155deg, ${palette.cloth} 0%, ${palette.clothDark} 100%)`,
        color: palette.ink,
        padding: compact ? '12px 11px' : '20px 18px',
      }}
    >
      {/* Engraved inner cover border */}
      <div
        className="pointer-events-none absolute inset-[6px] border"
        style={{ borderColor: `${palette.foil}42` }}
      />

      {/* Left binding hinge shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-2.5 bg-gradient-to-r from-black/35 to-transparent"
      />

      <div className="relative z-10 flex items-center justify-between text-[9px] font-semibold tracking-wider uppercase">
        <span style={{ color: palette.foil }}>Jilid {toRoman(week.week)}</span>
        <span className="opacity-75">Minggu {week.week}</span>
      </div>

      <div className="relative z-10 my-auto flex items-center justify-center py-0.5">
        <svg
          viewBox="0 0 120 108"
          className={compact ? 'h-20 w-24' : 'h-28 w-32'}
          aria-hidden="true"
        >
          <CoverMotif weekNum={week.week} color={palette.foil} />
        </svg>
      </div>

      <div className="relative z-10 border-t pt-2" style={{ borderColor: `${palette.foil}45` }}>
        <div
          className={`font-heading font-semibold leading-tight ${
            compact ? 'text-[13px]' : 'text-[17px]'
          }`}
          style={{ color: palette.ink }}
        >
          {week.spineTitle}
        </div>
        <div
          className="mt-0.5 text-[9px] font-medium opacity-80"
          style={{ color: palette.foil }}
        >
          {week.shortDate} 2026
        </div>
      </div>
    </div>
  );
}
