interface IllustrationProps {
  className?: string;
}

const COLUMNS = 8;
const ROWS = 4;
const SKIPPED = new Set([2, 3, 9, 10, 11, 17, 18, 25, 26]);
const READ = new Set([5, 14, 22, 30]);

export function CertSkipIllustration({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 480 320" role="img" aria-label="Grid of data blocks where skipped blocks are marked as certified absent" className={className}>
      <defs>
        <pattern id="certskip-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" className="stroke-lavender-400 dark:stroke-lavender-300" strokeWidth="2" />
        </pattern>
      </defs>
      <rect width="480" height="320" rx="24" className="fill-lavender-100/70 dark:fill-charcoal-200" />
      <rect x="32" y="28" width="416" height="264" rx="18" className="fill-white stroke-ivory-300 dark:fill-charcoal-300 dark:stroke-charcoal-50" strokeWidth="1" />

      <text x="56" y="62" className="fill-charcoal-300/70 font-sans text-[12px] font-medium dark:fill-ivory-200/70">
        Data blocks
      </text>
      <text x="424" y="62" textAnchor="end" className="fill-lavender-600 font-sans text-[12px] font-medium dark:fill-lavender-200">
        Query: region = X AND status = Y
      </text>

      {Array.from({ length: COLUMNS * ROWS }, (_, index) => {
        const col = index % COLUMNS;
        const row = Math.floor(index / COLUMNS);
        const x = 56 + col * 48;
        const y = 80 + row * 40;
        const skipped = SKIPPED.has(index);
        const read = READ.has(index);
        return (
          <g key={index}>
            <rect
              x={x}
              y={y}
              width="38"
              height="30"
              rx="6"
              className={
                skipped
                  ? 'stroke-lavender-400 dark:stroke-lavender-300'
                  : read
                    ? 'fill-sage-200 stroke-sage-400 dark:fill-sage-500/30 dark:stroke-sage-300'
                    : 'fill-ivory-100 stroke-ivory-300 dark:fill-charcoal-100 dark:stroke-charcoal-50'
              }
              fill={skipped ? 'url(#certskip-hatch)' : undefined}
              strokeWidth="1"
            />
            {!skipped && (
              <rect x={x + 8} y={y + 10} width="22" height="3" rx="1.5" className="fill-charcoal-300/25 dark:fill-ivory-200/25" />
            )}
          </g>
        );
      })}

      <path
        d="M56 232 H424"
        className="stroke-lavender-400 dark:stroke-lavender-300"
        strokeWidth="1.5"
        strokeDasharray="4 6"
        fill="none"
      />
      <rect x="56" y="248" width="14" height="14" rx="4" className="fill-ivory-100 stroke-ivory-300 dark:fill-charcoal-100 dark:stroke-charcoal-50" strokeWidth="1" />
      <text x="78" y="259" className="fill-charcoal-300/75 font-sans text-[11px] dark:fill-ivory-200/70">Read and filtered</text>
      <rect x="196" y="248" width="14" height="14" rx="4" className="stroke-lavender-400" strokeWidth="1" fill="url(#certskip-hatch)" />
      <text x="218" y="259" className="fill-charcoal-300/75 font-sans text-[11px] dark:fill-ivory-200/70">Certified absent, skipped</text>
      <rect x="352" y="248" width="14" height="14" rx="4" className="fill-sage-200 stroke-sage-400 dark:fill-sage-500/30 dark:stroke-sage-300" strokeWidth="1" />
      <text x="374" y="259" className="fill-charcoal-300/75 font-sans text-[11px] dark:fill-ivory-200/70">Matches</text>
    </svg>
  );
}
