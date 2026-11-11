import { ArrowRight } from 'lucide-react';
import { DetailSection } from '@/components/projects/ProjectPrimitives';
import type { CaseStudy } from '@/data/projects/types';

export function ProjectApproachSection({ project }: { project: CaseStudy }) {
  const { approach } = project;
  return (
    <DetailSection id="approach" label="Approach" title="How it works">
      <p className="max-w-3xl text-base leading-relaxed text-charcoal-300/85 sm:text-lg dark:text-ivory-200/75">
        {approach.intro}
      </p>

      <ol className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        {approach.steps.map((step, i) => (
          <li key={step} className="flex items-center gap-3">
            <span className="rounded-2xl border border-lavender-200/80 bg-lavender-100/50 px-4 py-2.5 text-sm font-medium text-charcoal-400 dark:border-lavender-500/25 dark:bg-lavender-500/10 dark:text-ivory-100">
              {step}
            </span>
            {i < approach.steps.length - 1 && (
              <ArrowRight size={16} className="shrink-0 rotate-90 text-sage-400 sm:rotate-0" aria-hidden="true" />
            )}
          </li>
        ))}
      </ol>

      <p className="mt-6 text-sm italic leading-relaxed text-charcoal-300/65 dark:text-ivory-200/55">{approach.caption}</p>
    </DetailSection>
  );
}
