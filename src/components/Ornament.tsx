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
        strokeOpacity="0.65"
      />
      <path
        d="M8 8C19 8 28 11 36 4M8 8C8 19 11 28 4 36"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.58"
      />
      <path
        d="M12 12L17 17M14 10L20 10M10 14L10 20"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.72"
      />
      <circle cx="10" cy="10" r="2.1" fill="currentColor" fillOpacity="0.7" />
    </svg>
  );
}

export function OrnamentalDivider({ className = '' }: CornerProps) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <div className="h-px flex-1 max-w-[130px] bg-gradient-to-r from-transparent to-[#C9A65C]/75" />
      <svg viewBox="0 0 48 16" className="w-12 h-4 text-[#A67C2E] shrink-0" fill="none">
        <path
          d="M24 1L29 8L24 15L19 8L24 1Z"
          stroke="currentColor"
          strokeWidth="1"
          fill="currentColor"
          fillOpacity="0.16"
        />
        <path
          d="M2 8H16M32 8H46"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeOpacity="0.62"
        />
        <circle cx="12" cy="8" r="1.5" fill="currentColor" fillOpacity="0.72" />
        <circle cx="36" cy="8" r="1.5" fill="currentColor" fillOpacity="0.72" />
      </svg>
      <div className="h-px flex-1 max-w-[130px] bg-gradient-to-l from-transparent to-[#C9A65C]/75" />
    </div>
  );
}

export function CoupleCrest({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const dims = size === 'sm' ? 'w-14 h-14' : 'w-20 h-20 md:w-24 md:h-24';

  return (
    <div className="inline-flex items-center justify-center relative" aria-hidden="true">
      <div className={`${dims} relative flex items-center justify-center`}>
        {/* Slowly rotating 8-point Mughal star ring */}
        <svg
          viewBox="0 0 96 96"
          className="absolute inset-0 w-full h-full text-[#C9A65C] animate-slow-turn opacity-75"
          fill="none"
        >
          <rect
            x="24"
            y="24"
            width="48"
            height="48"
            transform="rotate(45 48 48)"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeOpacity="0.65"
          />
          <rect
            x="24"
            y="24"
            width="48"
            height="48"
            stroke="currentColor"
            strokeWidth="0.8"
            strokeOpacity="0.45"
          />
        </svg>

        <svg viewBox="0 0 96 96" className="w-full h-full text-[#C9A65C] animate-crest" fill="none">
          <circle cx="48" cy="48" r="42" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.58" />
          <circle
            cx="48"
            cy="48"
            r="36"
            stroke="currentColor"
            strokeWidth="0.7"
            strokeOpacity="0.4"
            strokeDasharray="2 3"
          />
          <text
            x="48"
            y="54"
            textAnchor="middle"
            fill="#E5D4AD"
            className="font-display"
            fontSize="21"
            fontWeight="600"
            letterSpacing="1"
          >
            A&amp;B
          </text>
        </svg>
      </div>
    </div>
  );
}
