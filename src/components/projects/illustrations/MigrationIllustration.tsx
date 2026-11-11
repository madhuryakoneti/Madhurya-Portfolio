interface IllustrationProps {
  className?: string;
}

function FlowBox({ x, y, width, title, lines, tone }: { x: number; y: number; width: number; title: string; lines: string[]; tone: 'sage' | 'lavender' }) {
  const accent = tone === 'sage' ? 'fill-sage-500 dark:fill-sage-300' : 'fill-lavender-600 dark:fill-lavender-200';
  const band = tone === 'sage' ? 'fill-sage-100 dark:fill-sage-500/20' : 'fill-lavender-100 dark:fill-lavender-500/20';
  return (
    <g>
      <rect x={x} y={y} width={width} height="150" rx="16" className="fill-white stroke-ivory-300 dark:fill-charcoal-100 dark:stroke-charcoal-50" strokeWidth="1" />
      <rect x={x} y={y} width={width} height="34" rx="16" className={band} />
      <rect x={x} y={y + 22} width={width} height="12" className={band} />
      <text x={x + 14} y={y + 22} className={`${accent} font-sans text-[12px] font-semibold`}>
        {title}
      </text>
      {lines.map((line, i) => (
        <rect key={line} x={x + 14} y={y + 52 + i * 22} width={width - 28 - (i % 2) * 18} height="8" rx="4" className="fill-ivory-300 dark:fill-charcoal-50" />
      ))}
    </g>
  );
}

export function MigrationIllustration({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 480 320" role="img" aria-label="Migration architecture from BigQuery to a C#/.NET 8 console app and Cloud Run Jobs" className={className}>
      <defs>
        <marker id="migration-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" className="fill-sage-500 dark:fill-sage-300" />
        </marker>
      </defs>
      <rect width="480" height="320" rx="24" className="fill-sage-100/70 dark:fill-charcoal-200" />
      <rect x="32" y="28" width="416" height="264" rx="18" className="fill-ivory-50 stroke-ivory-300 dark:fill-charcoal-300 dark:stroke-charcoal-50" strokeWidth="1" />

      <FlowBox x={52} y={76} width={112} title="BigQuery" lines={['tables', 'partitions']} tone="lavender" />
      <FlowBox x={184} y={76} width={130} title="C# .NET 8" lines={['console app', 'batch loop', 'parallel']} tone="sage" />
      <FlowBox x={336} y={76} width={92} title="Cloud Run" lines={['job', 'scheduled']} tone="lavender" />

      <path d="M166 151 H180" className="stroke-sage-500 dark:stroke-sage-300" strokeWidth="2" markerEnd="url(#migration-arrow)" />
      <path d="M316 151 H332" className="stroke-sage-500 dark:stroke-sage-300" strokeWidth="2" markerEnd="url(#migration-arrow)" />

      <rect x="52" y="250" width="376" height="26" rx="13" className="fill-ivory-100 dark:fill-charcoal-100" />
      <text x="240" y="267" textAnchor="middle" className="fill-charcoal-300/75 font-sans text-[11px] font-medium dark:fill-ivory-200/70">
        SQL partitioning, parallel batches, Dataverse integration
      </text>
    </svg>
  );
}
