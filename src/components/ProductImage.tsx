import { useState } from 'react';
import type { FallbackKind } from '../data/catalog';

interface ProductImageProps {
  src: string;
  alt: string;
  fallbackKind: FallbackKind;
  className?: string;
}

function FallbackIllustration({ kind }: { kind: FallbackKind }) {
  switch (kind) {
    case 'cable':
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="240" fill="#ECEFE9" />
          <path
            d="M52 175 C 52 92, 130 88, 160 120 C 190 152, 268 148, 268 72"
            fill="none"
            stroke="#5D7864"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray="6 4"
          />
          <rect x="40" y="168" width="24" height="36" rx="5" fill="#2D5A47" />
          <rect x="46" y="204" width="12" height="12" rx="2" fill="#9AA39C" />
          <rect x="256" y="42" width="24" height="36" rx="5" fill="#2D5A47" />
          <rect x="262" y="30" width="12" height="12" rx="2" fill="#9AA39C" />
          <circle cx="160" cy="120" r="18" fill="none" stroke="#C8A983" strokeWidth="5" />
        </svg>
      );
    case 'dock':
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="240" fill="#EFECE6" />
          <ellipse cx="160" cy="196" rx="92" ry="14" fill="#DDD7CC" />
          <path d="M98 164 L222 164 L212 192 L108 192 Z" fill="#C9A87E" stroke="#A6855E" strokeWidth="2" />
          <rect x="132" y="52" width="56" height="114" rx="10" fill="#23302B" />
          <rect x="138" y="60" width="44" height="96" rx="6" fill="#DCE5DE" />
          <text
            x="160"
            y="108"
            textAnchor="middle"
            fill="#134231"
            fontFamily="Karla, sans-serif"
            fontWeight="700"
            fontSize="16"
          >
            8:15
          </text>
          <path d="M124 148 L196 148 L192 168 L128 168 Z" fill="#D5D9D6" stroke="#9AA39C" strokeWidth="1.5" />
        </svg>
      );
    case 'earbuds':
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="240" fill="#EFEDE8" />
          <ellipse cx="160" cy="186" rx="86" ry="14" fill="#DDD8CE" />
          <rect x="92" y="102" width="136" height="82" rx="41" fill="#F8F6F0" stroke="#D1CBC0" strokeWidth="2" />
          <rect x="98" y="72" width="124" height="44" rx="22" fill="#EDE9DF" stroke="#D1CBC0" strokeWidth="2" />
          <circle cx="136" cy="126" r="18" fill="#FFFFFF" stroke="#C7C1B6" strokeWidth="2" />
          <rect x="131" y="138" width="10" height="28" rx="5" fill="#FFFFFF" stroke="#C7C1B6" strokeWidth="2" />
          <circle cx="184" cy="126" r="18" fill="#FFFFFF" stroke="#C7C1B6" strokeWidth="2" />
          <rect x="179" y="138" width="10" height="28" rx="5" fill="#FFFFFF" stroke="#C7C1B6" strokeWidth="2" />
          <circle cx="160" cy="166" r="3" fill="#6F8974" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="240" fill="#E8EFEA" />
          <rect
            x="118"
            y="42"
            width="84"
            height="156"
            rx="16"
            fill={kind === 'case' ? '#B65B3F' : kind === 'phone-flip' ? '#2B3135' : '#6F8974'}
          />
          <rect x="126" y="54" width="68" height="132" rx="10" fill="#F7FEF9" opacity="0.22" />
          <rect x="144" y="62" width="32" height="5" rx="2.5" fill="#FFFFFF" opacity="0.5" />
        </svg>
      );
  }
}

export function ProductImage({ src, alt, fallbackKind, className = '' }: ProductImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`bg-surface-container flex items-center justify-center overflow-hidden ${className}`}
      >
        <FallbackIllustration kind={fallbackKind} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
