import { AlertCircle, ArrowRight, RotateCcw } from 'lucide-react';

interface IllustrationProps {
  className?: string;
}

export function ErrorRecoveryIllustration({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 480 320" role="img" aria-label="Interface concept showing an error message, a plain explanation, and recovery actions" className={className}>
      <rect width="480" height="320" rx="24" className="fill-lavender-100/70 dark:fill-charcoal-200" />
      <rect x="48" y="40" width="384" height="240" rx="20" className="fill-white stroke-ivory-300 dark:fill-charcoal-300 dark:stroke-charcoal-50" strokeWidth="1" />

      <rect x="72" y="64" width="336" height="64" rx="14" className="fill-lavender-100 dark:fill-lavender-500/20" />
      <foreignObject x="88" y="78" width="32" height="32">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-lavender-600 dark:bg-charcoal-300 dark:text-lavender-200">
          <AlertCircle size={18} aria-hidden="true" />
        </div>
      </foreignObject>
      <rect x="132" y="80" width="200" height="8" rx="4" className="fill-lavender-600/70 dark:fill-lavender-200/70" />
      <rect x="132" y="98" width="260" height="6" rx="3" className="fill-lavender-400/60 dark:fill-lavender-300/50" />

      <rect x="72" y="146" width="336" height="18" rx="6" className="fill-ivory-200 dark:fill-charcoal-100" />
      <rect x="72" y="172" width="290" height="8" rx="4" className="fill-ivory-300 dark:fill-charcoal-50" />
      <rect x="72" y="188" width="236" height="8" rx="4" className="fill-ivory-300 dark:fill-charcoal-50" />

      <rect x="72" y="222" width="150" height="40" rx="20" className="fill-sage-500 dark:fill-sage-300" />
      <foreignObject x="92" y="234" width="120" height="20">
        <div className="flex items-center gap-2 text-[12px] font-medium text-white dark:text-charcoal-400">
          <RotateCcw size={14} aria-hidden="true" />
          Try again
        </div>
      </foreignObject>
      <rect x="238" y="222" width="170" height="40" rx="20" className="fill-white stroke-sage-300 dark:fill-charcoal-100 dark:stroke-sage-400/60" strokeWidth="1.5" />
      <foreignObject x="256" y="234" width="150" height="20">
        <div className="flex items-center gap-2 text-[12px] font-medium text-sage-500 dark:text-sage-300">
          Fix the field
          <ArrowRight size={14} aria-hidden="true" />
        </div>
      </foreignObject>
    </svg>
  );
}
