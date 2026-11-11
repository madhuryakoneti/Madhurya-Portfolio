import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { goToSection } from '@/lib/router';
import { PROJECTS } from '@/data/projects';
import type { CaseStudy } from '@/data/projects/types';
import { ProjectHero } from '@/components/projects/ProjectHero';
import { ProjectOverviewSection } from '@/components/projects/ProjectOverviewSection';
import { ProjectApproachSection } from '@/components/projects/ProjectApproachSection';
import { ProjectContributionsSection } from '@/components/projects/ProjectContributionsSection';
import { ProjectOutcomesSection } from '@/components/projects/ProjectOutcomesSection';
import { ProjectPager, ProjectClosingCta } from '@/components/projects/ProjectPager';

interface ProjectPageProps {
  project: CaseStudy;
}

export function ProjectPage({ project }: ProjectPageProps) {
  const index = PROJECTS.findIndex((item) => item.slug === project.slug);
  const previous = index > 0 ? PROJECTS[index - 1] : undefined;
  const next = index < PROJECTS.length - 1 ? PROJECTS[index + 1] : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [project.slug]);

  return (
    <article className="pt-28 pb-24 md:pt-36">
      <div className="container-editorial">
        <a
          href="/#projects"
          onClick={(e) => {
            e.preventDefault();
            goToSection('projects');
          }}
          className="group inline-flex items-center gap-2 rounded-full border border-ivory-300/70 bg-white/60 px-4 py-2 text-sm font-medium text-charcoal-300 transition-colors hover:border-lavender-300 hover:text-lavender-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender-400 dark:border-charcoal-100/60 dark:bg-charcoal-200/60 dark:text-ivory-200 dark:hover:border-lavender-400/60 dark:hover:text-lavender-200"
        >
          <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-0.5" />
          Back to Projects
        </a>

        <ProjectHero project={project} />
        <ProjectOverviewSection project={project} />
        <ProjectApproachSection project={project} />
        <ProjectContributionsSection project={project} />
        <ProjectOutcomesSection project={project} />
      </div>

      <div className="container-editorial">
        <ProjectPager previous={previous} next={next} />
        <ProjectClosingCta />
      </div>
    </article>
  );
}
