interface CornerProps {
  className?: string;
}

export function CornerFlourish({ className = '' }: CornerProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none text-[#C9A65C] ${className}`}
    >
      <path
        d="M2 2H28C16 6 8 14 2 28V2Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeOpacity="0.6"
      />
      <path
        d="M8 8C19 8 28 11 36 4M8 8C8 19 11 28 4 36"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.55"
      />
      <path
        d="M12 12L17 17M14 10L20 10M10 14L10 20"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.7"
      />
      <circle cx="10" cy="10" r="2" fill="currentColor" fillOpacity="0.65" />
    </svg>
  );
}

export function OrnamentalDivider({ className = '' }: CornerProps) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <div className="h-px flex-1 max-w-[120px] bg-gradient-to-r from-transparent to-[#C9A65C]/70" />
      <svg viewBox="0 0 48 16" className="w-12 h-4 text-[#A67C2E] shrink-0" fill="none">
        <path
          d="M24 1L29 8L24 15L19 8L24 1Z"
          stroke="currentColor"
          strokeWidth="1"
          fill="currentColor"
          fillOpacity="0.14"
        />
        <path
          d="M2 8H16M32 8H46"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeOpacity="0.6"
        />
        <circle cx="12" cy="8" r="1.5" fill="currentColor" fillOpacity="0.7" />
        <circle cx="36" cy="8" r="1.5" fill="currentColor" fillOpacity="0.7" />
      </svg>
      <div className="h-px flex-1 max-w-[120px] bg-gradient-to-l from-transparent to-[#C9A65C]/70" />
    </div>
  );
}

export function CoupleCrest() {
  return (
    <div className="inline-flex items-center justify-center" aria-hidden="true">
      <svg viewBox="0 0 88 88" className="w-16 h-16 md:w-20 md:h-20 text-[#C9A65C]" fill="none">
        <circle cx="44" cy="44" r="38" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.55" />
        <circle cx="44" cy="44" r="33" stroke="currentColor" strokeWidth="0.7" strokeOpacity="0.4" strokeDasharray="2 3" />
        <rect
          x="22"
          y="22"
          width="44"
          height="44"
          transform="rotate(45 44 44)"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeOpacity="0.5"
        />
        <rect
          x="22"
          y="22"
          width="44"
          height="44"
          stroke="currentColor"
          strokeWidth="0.7"
          strokeOpacity="0.35"
        />
        <text
          x="44"
          y="49"
          textAnchor="middle"
          fill="#E5D4AD"
          className="font-display"
          fontSize="20"
          fontWeight="600"
          letterSpacing="1"
        >
          A&amp;B
        </text>
      </svg>
    </div>
  );
}
