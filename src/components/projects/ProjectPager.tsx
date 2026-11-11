import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link, goToSection } from '@/lib/router';
import type { CaseStudy } from '@/data/projects/types';

interface ProjectPagerProps {
  previous?: CaseStudy;
  next?: CaseStudy;
}

export function ProjectPager({ previous, next }: ProjectPagerProps) {
  if (!previous && !next) return null;
  return (
    <nav aria-label="Project navigation" className="grid gap-4 border-t border-ivory-300/60 pt-12 md:grid-cols-2 dark:border-charcoal-100/50">
      {previous && (
        <Link to={`/projects/${previous.slug}`} className="card card-hover group flex flex-col gap-2 p-6 text-left">
          <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-charcoal-300/60 dark:text-ivory-200/55">
            <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-0.5" />
            Previous project
          </span>
          <span className="font-serif text-xl font-semibold text-charcoal-400 dark:text-ivory-50">{previous.title}</span>
        </Link>
      )}
      {next && (
        <Link
          to={`/projects/${next.slug}`}
          className="card card-hover group flex flex-col items-start gap-2 p-6 text-left md:col-start-2 md:items-end md:text-right"
        >
          <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-charcoal-300/60 dark:text-ivory-200/55">
            Next project
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
          </span>
          <span className="font-serif text-xl font-semibold text-charcoal-400 dark:text-ivory-50">{next.title}</span>
        </Link>
      )}
    </nav>
  );
}

export function ProjectClosingCta() {
  return (
    <section
      aria-labelledby="closing-title"
      className="mt-16 rounded-3xl border border-lavender-200/70 bg-lavender-100/40 p-8 text-center sm:p-12 dark:border-lavender-500/25 dark:bg-lavender-500/10"
    >
      <h2 id="closing-title" className="font-serif text-3xl font-semibold text-charcoal-400 sm:text-4xl dark:text-ivory-50">
        Want to explore more?
      </h2>
      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-charcoal-300/80 sm:text-base dark:text-ivory-200/70">
        Discover more projects, experiments and ideas.
      </p>
      <button
        type="button"
        onClick={() => goToSection('projects')}
        className="group mt-8 inline-flex items-center gap-2 rounded-full bg-charcoal-400 px-6 py-3 text-sm font-medium text-ivory-50 transition-all hover:bg-charcoal-300 hover:shadow-lg dark:bg-lavender-400 dark:text-charcoal-400 dark:hover:bg-lavender-300"
      >
        View Other Projects ↗
      </button>
    </section>
  );
}
