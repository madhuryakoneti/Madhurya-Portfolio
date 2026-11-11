interface IllustrationProps {
  className?: string;
}

export function OntransIllustration({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 480 320" role="img" aria-label="Logistics dashboard with a shipment route map and status indicators" className={className}>
      <rect width="480" height="320" rx="24" className="fill-lavender-100/70 dark:fill-charcoal-200" />
      <rect x="32" y="28" width="416" height="264" rx="18" className="fill-white stroke-ivory-300 dark:fill-charcoal-300 dark:stroke-charcoal-50" strokeWidth="1" />
      <circle cx="56" cy="50" r="4" className="fill-lavender-300" />
      <circle cx="70" cy="50" r="4" className="fill-sage-300" />
      <circle cx="84" cy="50" r="4" className="fill-ivory-300 dark:fill-charcoal-50" />
      <rect x="330" y="42" width="102" height="16" rx="8" className="fill-ivory-200 dark:fill-charcoal-100" />

      <rect x="48" y="76" width="244" height="150" rx="12" className="fill-lavender-100/60 dark:fill-charcoal-100" />
      <path
        d="M48 110H292M48 144H292M48 178H292M96 76V226M144 76V226M192 76V226M240 76V226"
        className="stroke-lavender-200 dark:stroke-charcoal-50"
        strokeWidth="1"
        fill="none"
      />
      <path
        d="M70 196 C104 140, 140 206, 180 150 S248 110, 272 122"
        className="stroke-lavender-500 dark:stroke-lavender-300"
        strokeWidth="2.5"
        strokeDasharray="7 7"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="70" cy="196" r="7" className="fill-sage-500 stroke-white dark:stroke-charcoal-300" strokeWidth="2" />
      <circle cx="180" cy="150" r="6" className="fill-lavender-500 stroke-white dark:stroke-charcoal-300" strokeWidth="2" />
      <circle cx="272" cy="122" r="8" className="fill-sage-500 stroke-white dark:stroke-charcoal-300" strokeWidth="2.5" />

      {[
        { y: 76, bar: 0.82, dot: 'fill-sage-500' },
        { y: 124, bar: 0.56, dot: 'fill-lavender-500' },
        { y: 172, bar: 0.34, dot: 'fill-sage-300' },
      ].map((kpi) => (
        <g key={kpi.y}>
          <rect x="312" y={kpi.y} width="136" height="40" rx="12" className="fill-ivory-100 dark:fill-charcoal-100" />
          <circle cx="328" cy={kpi.y + 20} r="4" className={kpi.dot} />
          <rect x="342" y={kpi.y + 16} width="92" height="6" rx="3" className="fill-ivory-300 dark:fill-charcoal-50" />
          <rect x="342" y={kpi.y + 16} width={92 * kpi.bar} height="6" rx="3" className="fill-lavender-400 dark:fill-lavender-300" />
          <rect x="342" y={kpi.y + 27} width="56" height="4" rx="2" className="fill-ivory-300 dark:fill-charcoal-50" />
        </g>
      ))}

      {[0, 1].map((row) => (
        <g key={row}>
          <rect x="48" y={244 + row * 22} width="400" height="14" rx="7" className="fill-ivory-100 dark:fill-charcoal-100" />
          <rect x="60" y={248 + row * 22} width="110" height="6" rx="3" className="fill-ivory-300 dark:fill-charcoal-50" />
          <rect x="300" y={248 + row * 22} width="60" height="6" rx="3" className="fill-ivory-300 dark:fill-charcoal-50" />
          <rect x="384" y={246 + row * 22} width="50" height="10" rx="5" className={row === 0 ? 'fill-sage-200 dark:fill-sage-500/40' : 'fill-lavender-200 dark:fill-lavender-500/40'} />
        </g>
      ))}
    </svg>
  );
}
