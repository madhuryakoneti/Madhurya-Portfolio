import { motion } from 'framer-motion';
import { StatusPill, Tag } from '@/components/projects/ProjectPrimitives';
import type { CaseStudy } from '@/data/projects/types';

export function ProjectHero({ project }: { project: CaseStudy }) {
  const { Illustration } = project;
  return (
    <header className="grid items-center gap-12 pt-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
      <div>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <StatusPill status={project.status} note={project.statusNote} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="eyebrow mt-6 text-lavender-500 dark:text-lavender-300"
        >
          {project.category}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-3 font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-charcoal-400 sm:text-5xl lg:text-6xl dark:text-ivory-50"
        >
          {project.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.14 }}
          className="mt-3 font-serif text-lg italic text-sage-500 sm:text-xl dark:text-sage-300"
        >
          {project.subtitle}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-charcoal-300/80 sm:text-lg dark:text-ivory-200/70"
        >
          {project.description}
        </motion.p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="overflow-hidden rounded-3xl shadow-sm"
      >
        <Illustration className="block h-auto w-full" />
      </motion.div>
    </header>
  );
}
