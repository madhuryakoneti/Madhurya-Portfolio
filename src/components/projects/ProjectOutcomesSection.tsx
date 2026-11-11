import { ArrowUpRight, BookOpen } from 'lucide-react';
import { BulletList, DetailSection } from '@/components/projects/ProjectPrimitives';
import { PUBLICATION } from '@/data/portfolio';
import type { CaseStudy } from '@/data/projects/types';

export function ProjectOutcomesSection({ project }: { project: CaseStudy }) {
  const { outcomes } = project;
  return (
    <DetailSection id="outcomes" label="Outcomes" title="Results and what I learned">
      <div className={`grid gap-12 md:gap-16 ${project.learnings.length > 0 ? 'md:grid-cols-2' : ''}`}>
        <div>
          <h3 className="font-serif text-xl font-semibold text-charcoal-400 dark:text-ivory-50">{outcomes.heading}</h3>
          {outcomes.intro && (
            <p className="mt-3 text-sm leading-relaxed text-charcoal-300/75 dark:text-ivory-200/65">{outcomes.intro}</p>
          )}
          <div className="mt-5">
            <BulletList items={outcomes.items} />
          </div>
        </div>

        {project.learnings.length > 0 && (
          <div>
            <h3 className="font-serif text-xl font-semibold text-charcoal-400 dark:text-ivory-50">What I learned</h3>
            <div className="mt-5">
              <BulletList items={project.learnings} />
            </div>
          </div>
        )}
      </div>

      {project.relatedPublication && (
        <div className="card mt-12 flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sage-100 text-sage-500 dark:bg-sage-500/15 dark:text-sage-300">
              <BookOpen size={20} aria-hidden="true" />
            </div>
            <div>
              <p className="eyebrow text-sage-500 dark:text-sage-300">Related research</p>
              <p className="mt-2 text-base font-medium leading-snug text-charcoal-400 dark:text-ivory-50">{PUBLICATION.title}</p>
              <p className="mt-1 text-sm text-charcoal-300/70 dark:text-ivory-200/60">{PUBLICATION.conference} · DOI {PUBLICATION.doi}</p>
            </div>
          </div>
          <a
            href={PUBLICATION.url}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-ivory-300 bg-white/60 px-5 py-2.5 text-sm font-medium text-charcoal-300 transition-all hover:border-lavender-300 hover:text-lavender-600 dark:border-charcoal-100/60 dark:bg-charcoal-200/60 dark:text-ivory-100 dark:hover:border-lavender-400/60 dark:hover:text-lavender-200"
          >
            Read on DOI
            <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      )}
    </DetailSection>
  );
}
