import { BulletList, DetailSection } from '@/components/projects/ProjectPrimitives';
import type { CaseStudy } from '@/data/projects/types';

export function ProjectContributionsSection({ project }: { project: CaseStudy }) {
  return (
    <DetailSection id="contributions" label="My Contributions" title="What I did, and what was hard">
      <div className={`grid gap-12 md:gap-16 ${project.challenges.length > 0 ? 'md:grid-cols-2' : ''}`}>
        <div>
          <h3 className="font-serif text-xl font-semibold text-charcoal-400 dark:text-ivory-50">My contributions</h3>
          <div className="mt-5">
            <BulletList items={project.contributions} />
          </div>
        </div>

        {project.challenges.length > 0 && (
          <div>
            <h3 className="font-serif text-xl font-semibold text-charcoal-400 dark:text-ivory-50">Challenges and trade-offs</h3>
            <ul className="mt-5 space-y-4">
              {project.challenges.map((challenge) => (
                <li key={challenge.title} className="card p-5">
                  <p className="font-medium text-charcoal-400 dark:text-ivory-50">{challenge.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-300/80 dark:text-ivory-200/70">{challenge.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </DetailSection>
  );
}
