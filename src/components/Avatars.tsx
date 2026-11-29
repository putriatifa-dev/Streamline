import React from 'react';

export function StreamlineLogo({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M17.5 6.5L5.5 18.5C4.7 19.3 4.7 20.7 5.5 21.5L17.5 33.5C18.3 34.3 19.7 34.3 20.5 33.5L25.5 28.5L13.5 16.5L20.5 9.5L17.5 6.5Z"
        fill="#60A5FA"
      />
      <path
        d="M21.5 6.5L34.5 19.5C35.3 20.3 35.3 21.7 34.5 22.5L21.5 35.5C20.7 36.3 19.3 36.3 18.5 35.5L11.5 28.5L24.5 15.5L18.5 9.5L21.5 6.5Z"
        fill="#1677FF"
      />
      <path
        d="M20 14.5L25.5 20L20 25.5L14.5 20L20 14.5Z"
        fill="#0F4EC7"
      />
    </svg>
  );
}

export function UserProfileAvatar({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-label="Putri Atifa avatar">
      <circle cx="32" cy="32" r="32" fill="#E5E7EB" />
      <path d="M12 60C14.5 47.5 22.5 42 32 42C41.5 42 49.5 47.5 52 60H12Z" fill="#1F2937" />
      <path d="M22 44.5C25.5 48 38.5 48 42 44.5L39 58H25L22 44.5Z" fill="#374151" />
      <path
        d="M19 29C19 18.5 24.8 11 32 11C39.2 11 45 18.5 45 29V41C45 43.2 43.2 45 41 45H23C20.8 45 19 43.2 19 41V29Z"
        fill="#111827"
      />
      <ellipse cx="32" cy="28" rx="9.5" ry="11" fill="#F1C7A5" />
      <path
        d="M22 25.5C22.5 18 27 14 32.5 14C38 14 42 18.2 42 25.5C39 22 35.5 20.5 32 20.5C28.5 20.5 25 22 22 25.5Z"
        fill="#18181B"
      />
      <circle cx="28.5" cy="28.5" r="1.3" fill="#1F2937" />
      <circle cx="35.5" cy="28.5" r="1.3" fill="#1F2937" />
      <path
        d="M29 33.5C30.4 35 33.6 35 35 33.5"
        stroke="#B45309"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function InfluencerIllustrationAvatar({
  variant,
  className = 'w-24 h-24',
}: {
  variant: 'tifaja' | 'naura' | 'rizky';
  className?: string;
}) {
  if (variant === 'naura') {
    return (
      <svg viewBox="0 0 120 120" fill="none" className={className} aria-label="Avatar Naura">
        <circle cx="60" cy="60" r="60" fill="#FDE68A" />
        <path d="M26 114C30 89 44 80 60 80C76 80 90 89 94 114H26Z" fill="#EC4899" />
        <path d="M35 50C35 28 46 18 60 18C74 18 85 28 85 50V74H35V50Z" fill="#451A03" />
        <circle cx="60" cy="54" r="21" fill="#F6C8A5" />
        <path d="M39 49C42 32 51 25 60 25C69 25 78 32 81 49C74 41 67 39 60 39C53 39 46 41 39 49Z" fill="#451A03" />
        <circle cx="52" cy="54" r="2.4" fill="#1F2937" />
        <circle cx="68" cy="54" r="2.4" fill="#1F2937" />
        <ellipse cx="47" cy="60" rx="3.5" ry="2" fill="#FDA4AF" />
        <ellipse cx="73" cy="60" rx="3.5" ry="2" fill="#FDA4AF" />
        <path d="M54 63C57 67 63 67 66 63" stroke="#9A3412" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  }

  if (variant === 'rizky') {
    return (
      <svg viewBox="0 0 120 120" fill="none" className={className} aria-label="Avatar Rizky">
        <circle cx="60" cy="60" r="60" fill="#DBEAFE" />
        <path d="M26 114C30 89 44 80 60 80C76 80 90 89 94 114H26Z" fill="#1E293B" />
        <circle cx="60" cy="54" r="21" fill="#F2BE96" />
        <path d="M38 47C39 29 48 22 60 22C72 22 81 29 82 47C76 38 69 34 60 34C51 34 44 38 38 47Z" fill="#0F172A" />
        <rect x="44" y="49" width="13" height="9" rx="3" stroke="#1E293B" strokeWidth="2.4" fill="white" fillOpacity="0.2" />
        <rect x="63" y="49" width="13" height="9" rx="3" stroke="#1E293B" strokeWidth="2.4" fill="white" fillOpacity="0.2" />
        <line x1="57" y1="53.5" x2="63" y2="53.5" stroke="#1E293B" strokeWidth="2.4" />
        <circle cx="50.5" cy="53.5" r="2" fill="#1F2937" />
        <circle cx="69.5" cy="53.5" r="2" fill="#1F2937" />
        <path d="M54 65C57.5 68 62.5 68 66 65" stroke="#9A3412" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-label="Avatar @tifaja2307">
      <circle cx="60" cy="60" r="60" fill="#F7F08B" />
      {/* Hair back */}
      <path
        d="M32 48C32 25 44 16 60 16C76 16 88 25 88 48L90 82C90 85 87 88 84 88H36C33 88 30 85 30 82L32 48Z"
        fill="#704B2C"
        stroke="#1F2937"
        strokeWidth="2.2"
      />
      {/* Shirt */}
      <path
        d="M34 114C37 92 46 84 60 84C74 84 83 92 86 114H34Z"
        fill="#BFE3F2"
        stroke="#1F2937"
        strokeWidth="2.2"
      />
      {/* Polka dots on shirt */}
      <circle cx="48" cy="98" r="2" fill="#FFFFFF" />
      <circle cx="62" cy="95" r="2" fill="#FFFFFF" />
      <circle cx="72" cy="102" r="2" fill="#FFFFFF" />
      <circle cx="54" cy="107" r="2" fill="#FFFFFF" />
      {/* Face */}
      <ellipse
        cx="60"
        cy="56"
        rx="22"
        ry="21"
        fill="#FCE0C8"
        stroke="#1F2937"
        strokeWidth="2.2"
      />
      {/* Bangs */}
      <path
        d="M38 50C40 31 50 24 60 24C70 24 80 31 82 50C77 44 72 41 68 44C64 41 59 41 55 44C51 41 44 44 38 50Z"
        fill="#704B2C"
        stroke="#1F2937"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Eyes */}
      <circle cx="51" cy="56" r="2.6" fill="#1F2937" />
      <circle cx="69" cy="56" r="2.6" fill="#1F2937" />
      <circle cx="50.2" cy="55.1" r="0.9" fill="#FFFFFF" />
      <circle cx="68.2" cy="55.1" r="0.9" fill="#FFFFFF" />
      {/* Blush */}
      <ellipse cx="45" cy="61" rx="3.5" ry="2" fill="#F9A8D4" fillOpacity="0.7" />
      <ellipse cx="75" cy="61" rx="3.5" ry="2" fill="#F9A8D4" fillOpacity="0.7" />
      {/* Smile */}
      <path
        d="M55 63.5C57.5 66.5 62.5 66.5 65 63.5"
        stroke="#1F2937"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Left waving hand */}
      <path
        d="M27 72C25 65 28 60 32 61C34 61.5 36 65 36 70C36 74 34 78 30 78C28 78 27 75 27 72Z"
        fill="#FCE0C8"
        stroke="#1F2937"
        strokeWidth="2"
      />
      {/* Right waving hand */}
      <path
        d="M93 72C95 65 92 60 88 61C86 61.5 84 65 84 70C84 74 86 78 90 78C92 78 93 75 93 72Z"
        fill="#FCE0C8"
        stroke="#1F2937"
        strokeWidth="2"
      />
    </svg>
  );
}
