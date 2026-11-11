interface IllustrationProps {
  className?: string;
}

const OBSERVED = 'M52 230 L88 212 L124 222 L160 178 L196 190 L232 150 L268 162';
const FORECAST = 'M268 162 L304 140 L340 128 L376 112 L412 104';
const BAND_UPPER = 'M268 162 L304 130 L340 114 L376 92 L412 80';

export function ForecastIllustration({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 480 320" role="img" aria-label="Illustrative cash demand forecast chart with observed values, a forecast range, and a not real data label" className={className}>
      <rect width="480" height="320" rx="24" className="fill-sage-100/70 dark:fill-charcoal-200" />
      <rect x="32" y="28" width="416" height="264" rx="18" className="fill-white stroke-ivory-300 dark:fill-charcoal-300 dark:stroke-charcoal-50" strokeWidth="1" />

      <text x="56" y="62" className="fill-charcoal-300/75 font-sans text-[12px] font-medium dark:fill-ivory-200/70">
        Branch cash demand
      </text>
      <rect x="312" y="48" width="120" height="22" rx="11" className="fill-lavender-100 dark:fill-lavender-500/20" />
      <text x="372" y="63" textAnchor="middle" className="fill-lavender-600 font-sans text-[10px] font-medium dark:fill-lavender-200">
        Illustrative · Not Real Data
      </text>

      {[110, 160, 210, 250].map((y) => (
        <path key={y} d={`M56 ${y} H424`} className="stroke-ivory-300 dark:stroke-charcoal-50" strokeWidth="1" fill="none" />
      ))}

      <path d={`${BAND_UPPER} L412 128 L376 132 L340 142 L304 152 L268 162 Z`} className="fill-sage-300/40 dark:fill-sage-400/25" />
      <path d={OBSERVED} className="stroke-lavender-500 dark:stroke-lavender-300" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" fill="none" />
      <path d={FORECAST} className="stroke-sage-500 dark:stroke-sage-300" strokeWidth="2.5" strokeDasharray="6 6" strokeLinecap="round" fill="none" />

      <line x1="268" y1="96" x2="268" y2="250" className="stroke-charcoal-300/30 dark:stroke-ivory-200/30" strokeWidth="1" strokeDasharray="3 4" />
      <circle cx="268" cy="162" r="5" className="fill-lavender-500 stroke-white dark:stroke-charcoal-300" strokeWidth="2" />

      <g className="font-sans text-[10px] fill-charcoal-300/60 dark:fill-ivory-200/55">
        <text x="56" y="272">Observed</text>
        <text x="130" y="272">Forecast range</text>
      </g>
      <line x1="56" y1="284" x2="80" y2="284" className="stroke-lavender-500 dark:stroke-lavender-300" strokeWidth="2.5" />
      <line x1="130" y1="284" x2="154" y2="284" className="stroke-sage-500 dark:stroke-sage-300" strokeWidth="2.5" strokeDasharray="4 4" />
    </svg>
  );
}
