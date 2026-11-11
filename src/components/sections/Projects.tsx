import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { PROJECTS } from '@/data/projects';
import { Link } from '@/lib/router';

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 py-24 md:py-32">
      <div className="container-editorial">
        <SectionHeading
          label="Projects"
          title={
            <>
              Things I'm <span className="italic text-lavender-500 dark:text-lavender-300">exploring</span>
            </>
          }
          description="A mix of research, real-world engineering, and data science work. Open any project to read the full case study."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {PROJECTS.map((project, i) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="card card-hover group relative flex flex-col overflow-hidden p-5"
            >
              <project.Illustration className="block h-auto w-full rounded-2xl" />

              <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
                <p className="eyebrow text-sage-500 dark:text-sage-300">{project.status} · {project.statusNote}</p>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-charcoal-400 dark:text-ivory-50">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="transition-colors after:absolute after:inset-0 after:rounded-[inherit] after:content-[''] hover:text-lavender-600 focus-visible:outline-none dark:hover:text-lavender-200"
                  >
                    {project.title}
                  </Link>
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal-300/80 dark:text-ivory-200/70">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-ivory-300/70 bg-ivory-100/60 px-3 py-1 text-xs font-medium text-charcoal-300/75 dark:border-charcoal-100/60 dark:bg-charcoal-100/50 dark:text-ivory-200/65"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-6 border-t border-ivory-300/60 pt-4 dark:border-charcoal-100/50">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-lavender-600 transition-colors hover:text-lavender-500 dark:text-lavender-300 dark:hover:text-lavender-200"
                  >
                    View Project
                    <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
