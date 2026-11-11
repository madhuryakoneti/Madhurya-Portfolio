import { BulletList, DetailSection } from '@/components/projects/ProjectPrimitives';
import type { CaseStudy } from '@/data/projects/types';

export function ProjectOverviewSection({ project }: { project: CaseStudy }) {
  return (
    <DetailSection id="overview" label="Overview" title="What this project is about">
      <div className="max-w-3xl space-y-5">
        {project.overview.map((paragraph) => (
          <p key={paragraph} className="text-base leading-relaxed text-charcoal-300/85 sm:text-lg dark:text-ivory-200/75">
            {paragraph}
          </p>
        ))}
        {project.highlights && (
          <div className="pt-2">
            <h3 className="font-serif text-xl font-semibold text-charcoal-400 dark:text-ivory-50">What the project includes</h3>
            <div className="mt-4">
              <BulletList items={project.highlights} />
            </div>
          </div>
        )}
      </div>
    </DetailSection>
  );
}
