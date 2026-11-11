import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Award, BookOpen, ExternalLink, type LucideIcon } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { CERTIFICATIONS, PUBLICATION } from '@/data/portfolio';
import { Link } from '@/lib/router';

interface AchievementCardProps {
  icon: LucideIcon;
  label: string;
  delay: number;
  children: ReactNode;
  accent: 'sage' | 'lavender';
}

function AchievementCard({ icon: Icon, label, delay, children, accent }: AchievementCardProps) {
  const iconClass =
    accent === 'sage'
      ? 'bg-sage-100 text-sage-500 dark:bg-sage-500/15 dark:text-sage-300'
      : 'bg-lavender-100 text-lavender-600 dark:bg-lavender-500/15 dark:text-lavender-200';
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay }}
      className="card card-hover relative flex h-full flex-col overflow-hidden p-7 sm:p-8"
    >
      <div className="flex items-center gap-4">
        <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${iconClass}`}>
          <Icon size={22} />
        </div>
        <p className="eyebrow text-lavender-500 dark:text-lavender-300">{label}</p>
      </div>
      <div className="mt-6 flex flex-1 flex-col">{children}</div>
    </motion.article>
  );
}

export function Achievements() {
  return (
    <section id="achievements" className="scroll-mt-24 bg-ivory-100/60 py-24 md:py-32 dark:bg-charcoal-200/40">
      <div className="container-editorial">
        <SectionHeading
          label="Achievements"
          title={
            <>
              Credentials & <span className="italic text-lavender-500 dark:text-lavender-300">research</span>
            </>
          }
          description="Professional certifications and a published research paper that document my training and work."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <AchievementCard icon={Award} label="Certifications" delay={0} accent="sage">
            <ul className="divide-y divide-ivory-300/70 dark:divide-charcoal-100/60">
              {CERTIFICATIONS.map((cert) => (
                <li key={cert} className="py-4 first:pt-0 last:pb-0">
                  <p className="text-base font-medium leading-snug text-charcoal-400 dark:text-ivory-50">{cert}</p>
                </li>
              ))}
            </ul>
          </AchievementCard>

          <AchievementCard icon={BookOpen} label="Research Publication" delay={0.08} accent="lavender">
            <h3 className="text-lg font-medium leading-relaxed text-charcoal-400 sm:text-xl dark:text-ivory-50">
              {PUBLICATION.title}
            </h3>
            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex flex-wrap gap-x-2">
                <dt className="font-medium text-charcoal-300/65 dark:text-ivory-200/55">Venue</dt>
                <dd className="text-charcoal-300/85 dark:text-ivory-200/75">{PUBLICATION.conference}</dd>
              </div>
              <div className="flex flex-wrap gap-x-2">
                <dt className="font-medium text-charcoal-300/65 dark:text-ivory-200/55">DOI</dt>
                <dd className="break-all font-mono text-xs leading-relaxed text-charcoal-300/85 sm:text-sm dark:text-ivory-200/75">
                  {PUBLICATION.doi}
                </dd>
              </div>
            </dl>
            <div className="mt-auto flex flex-wrap gap-3 pt-6">
              <a
                href={PUBLICATION.url}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-ivory-300 bg-white/60 px-5 py-2.5 text-sm font-medium text-charcoal-300 transition-all hover:border-lavender-300 hover:text-lavender-600 dark:border-charcoal-100/60 dark:bg-charcoal-200/60 dark:text-ivory-100 dark:hover:border-lavender-400/60 dark:hover:text-lavender-200"
              >
                Read on DOI
                <ExternalLink size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <Link
                to={`/projects/${PUBLICATION.relatedProjectSlug}`}
                className="group inline-flex items-center gap-2 rounded-full border border-lavender-300 bg-lavender-100/60 px-5 py-2.5 text-sm font-medium text-lavender-600 transition-all hover:bg-lavender-100 dark:border-lavender-500/40 dark:bg-lavender-500/10 dark:text-lavender-200 dark:hover:bg-lavender-500/20"
              >
                View related project
                <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </AchievementCard>
        </div>
      </div>
    </section>
  );
}
