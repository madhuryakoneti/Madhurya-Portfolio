import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

export const TAG_CLASS =
  'rounded-full border border-ivory-300/70 bg-ivory-100/60 px-3 py-1 text-xs font-medium text-charcoal-300/75 dark:border-charcoal-100/60 dark:bg-charcoal-100/50 dark:text-ivory-200/65';

export function Tag({ children }: { children: ReactNode }) {
  return <span className={TAG_CLASS}>{children}</span>;
}

interface DetailSectionProps {
  id: string;
  label: string;
  title: ReactNode;
  children: ReactNode;
}

export function DetailSection({ id, label, title, children }: DetailSectionProps) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-28 border-t border-ivory-300/60 py-16 md:py-20 dark:border-charcoal-100/50"
    >
      <p className="eyebrow text-lavender-500 dark:text-lavender-300">{label}</p>
      <h2
        id={`${id}-title`}
        className="mt-3 font-serif text-3xl font-semibold leading-[1.2] text-charcoal-400 sm:text-4xl dark:text-ivory-50"
      >
        {title}
      </h2>
      <div className="mt-8">{children}</div>
    </motion.section>
  );
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm leading-relaxed text-charcoal-300/85 sm:text-base dark:text-ivory-200/75">
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sage-400" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function StatusPill({ status, note }: { status: 'Completed' | 'In Progress'; note: string }) {
  const completed = status === 'Completed';
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-ivory-300/70 bg-white/60 px-4 py-1.5 text-xs font-medium tracking-wide text-charcoal-300/80 backdrop-blur-sm dark:border-charcoal-100/60 dark:bg-charcoal-200/60 dark:text-ivory-200/80">
      <span className={`h-2 w-2 rounded-full ${completed ? 'bg-sage-400' : 'bg-lavender-400'}`} aria-hidden="true" />
      {status} · {note}
    </span>
  );
}
