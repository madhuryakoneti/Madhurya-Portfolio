import { motion } from 'framer-motion';
import { ArrowUpRight, Calendar } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { EXPERIENCE, type ExperienceItem } from '@/data/portfolio';
import { Link } from '@/lib/router';

function OrganizationCard({ item, index }: { item: ExperienceItem; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative card card-hover overflow-hidden p-6 sm:p-8"
    >
      <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-lavender-100/60 blur-2xl dark:bg-lavender-500/10" />

      <div className="relative flex items-center gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-lavender-100 text-lavender-600 dark:bg-lavender-500/15 dark:text-lavender-200">
          <item.icon size={22} />
        </div>
        <div>
          <h3 className="font-serif text-xl font-semibold leading-snug text-charcoal-400 dark:text-ivory-50">
            {item.company}
          </h3>
          <p className="mt-1 text-sm text-charcoal-300/70 dark:text-ivory-200/60">{item.meta}</p>
        </div>
      </div>

      <ol className="relative mt-8 space-y-10">
        {item.positions.map((position, i) => (
          <li key={position.title} className="relative pl-8">
            <span
              aria-hidden="true"
              className="absolute left-0 top-2 h-3 w-3 rounded-full border-2 border-lavender-400 bg-ivory-50 dark:bg-charcoal-300"
            />
            {i < item.positions.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute left-[5px] top-6 -bottom-10 w-px bg-gradient-to-b from-lavender-300/70 to-lavender-300/20 dark:from-lavender-500/40 dark:to-lavender-500/10"
              />
            )}

            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h4 className="font-serif text-lg font-semibold text-charcoal-400 dark:text-ivory-50">{position.title}</h4>
                <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-ivory-200/70 px-3 py-1 text-xs font-medium text-charcoal-300/70 dark:bg-charcoal-100/60 dark:text-ivory-200/60">
                  <Calendar size={12} />
                  {position.dates}
                </span>
              </div>
              {position.caseStudySlug && (
                <Link
                  to={`/projects/${position.caseStudySlug}`}
                  className="group inline-flex shrink-0 items-center gap-1.5 self-start text-sm font-medium text-lavender-600 transition-colors hover:text-lavender-500 dark:text-lavender-300 dark:hover:text-lavender-200"
                >
                  View case study
                  <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              )}
            </div>

            <p className="mt-5 text-sm leading-relaxed text-charcoal-300/85 dark:text-ivory-200/75">{position.summary}</p>

            <ul className="mt-4 space-y-3">
              {position.points.map((point) => (
                <li key={point} className="flex gap-3 text-sm leading-relaxed text-charcoal-300/80 dark:text-ivory-200/70">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage-400" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {position.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-lavender-200/80 bg-lavender-100/50 px-3 py-1 text-xs font-medium text-lavender-600/90 dark:border-lavender-500/25 dark:bg-lavender-500/10 dark:text-lavender-200/80"
                >
                  {tag}
                </span>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </motion.article>
  );
}

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 bg-ivory-100/60 py-24 md:py-32 dark:bg-charcoal-200/40">
      <div className="container-editorial">
        <SectionHeading
          label="Experience"
          title={
            <>
              Where I've <span className="italic text-lavender-500 dark:text-lavender-300">built</span> things
            </>
          }
          description="A professional timeline across software engineering, data pipelines, and analytics."
        />

        <div className="mt-14 space-y-6">
          {EXPERIENCE.map((item, i) => (
            <OrganizationCard key={item.company} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
