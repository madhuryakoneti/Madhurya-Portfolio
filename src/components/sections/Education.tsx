import { motion } from 'framer-motion';
import { Calendar, GraduationCap } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { EDUCATION } from '@/data/portfolio';

export function Education() {
  return (
    <section id="education" className="scroll-mt-24 py-24 md:py-32">
      <div className="container-editorial">
        <SectionHeading
          label="Education"
          title={
            <>
              The <span className="italic text-lavender-500 dark:text-lavender-300">classroom</span>
            </>
          }
          description="Where I've been studying the foundations and the frontier."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {EDUCATION.map((edu, i) => (
            <motion.article
              key={`${edu.degree}-${edu.school}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card card-hover relative overflow-hidden p-7 md:p-8"
            >
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-sage-200/50 blur-2xl dark:bg-sage-500/10" />

              <div className="relative flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sage-100 text-sage-500 dark:bg-sage-500/15 dark:text-sage-300">
                  <GraduationCap size={22} />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-charcoal-400 dark:text-ivory-50">
                    {edu.degree}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-sage-500 dark:text-sage-300">
                    {edu.school}
                  </p>
                </div>
              </div>

              <p className="relative mt-5 inline-flex items-center gap-1.5 rounded-full bg-ivory-200/70 px-3 py-1 text-xs font-medium text-charcoal-300/70 dark:bg-charcoal-100/60 dark:text-ivory-200/60">
                <Calendar size={12} />
                {edu.date}
              </p>

              <ul className="relative mt-5 space-y-2">
                {edu.details.map((detail) => (
                  <li key={detail} className="text-sm leading-relaxed text-charcoal-300/80 dark:text-ivory-200/70">
                    {detail}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
