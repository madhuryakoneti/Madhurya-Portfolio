import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/SectionHeading';
import { SKILLS } from '@/data/portfolio';

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 bg-ivory-100/60 py-24 md:py-32 dark:bg-charcoal-200/40">
      <div className="container-editorial">
        <SectionHeading
          label="Skills"
          title={
            <>
              The <span className="italic text-lavender-500 dark:text-lavender-300">toolkit</span> I reach for
            </>
          }
          description="Languages, systems, and tools I use across software engineering and data work."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map((category, i) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="card card-hover p-6"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-lavender-100 text-lavender-600 dark:bg-lavender-500/15 dark:text-lavender-200">
                  <category.icon size={18} />
                </div>
                <h3 className="font-serif text-lg font-semibold text-charcoal-400 dark:text-ivory-50">
                  {category.title}
                </h3>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-ivory-300/70 bg-white/70 px-3 py-1.5 text-sm font-medium text-charcoal-300/85 transition-colors hover:border-lavender-300 hover:text-lavender-600 dark:border-charcoal-100/60 dark:bg-charcoal-100/40 dark:text-ivory-200/75 dark:hover:border-lavender-400/60 dark:hover:text-lavender-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
