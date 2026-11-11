import { motion } from 'framer-motion';
import { Code2, Database, Sparkles } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';

const PILLARS = [
  {
    icon: Code2,
    title: 'Software Engineering',
    text: 'Building maintainable systems with care — from application support to cloud-native migrations.',
  },
  {
    icon: Database,
    title: 'Data Systems',
    text: 'Designing data pipelines, working with warehouses, and turning raw data into something useful.',
  },
  {
    icon: Sparkles,
    title: 'Data Science',
    text: 'Exploring analytics, forecasting, and intelligent applications that solve real problems.',
  },
];

const STORY = [
  'My journey began with an undergraduate degree in Information Technology, where I developed a strong foundation in software engineering and discovered the potential of technology to solve real-world challenges. Through academic projects and professional experiences, I have explored software development, web applications, enterprise systems, data analytics, and predictive modelling.',
  'Over time, my interests evolved towards the intersection of Software Engineering, Artificial Intelligence, and Data Science. I enjoy breaking down complex problems, uncovering meaningful patterns in data, and transforming ideas into practical, intelligent solutions.',
  "Currently, I am pursuing my Master's in Computer Science, specialising in Data Science at Stony Brook University. I am focused on deepening my technical expertise, exploring emerging technologies, and building solutions that combine analytical thinking, engineering excellence, and innovation.",
];

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-24 md:py-32">
      <div className="container-editorial">
        <SectionHeading
          label="About"
          title={
            <>
              Turning complex problems into <span className="italic text-lavender-500 dark:text-lavender-300">thoughtful</span>{' '}
              <span className="italic text-sage-400">solutions</span>
            </>
          }
        />

        <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
          <motion.blockquote
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="relative border-l-2 border-lavender-300 pl-6 dark:border-lavender-500/50"
          >
            <p className="font-serif text-xl leading-relaxed text-charcoal-400 sm:text-2xl dark:text-ivory-100">
              I'm always curious, always learning, and always looking for something meaningful to build.
            </p>
            <p className="mt-4 eyebrow text-sage-400 dark:text-sage-300">
              Software Engineering × Data Science
            </p>
          </motion.blockquote>

          <div className="space-y-5">
            {STORY.map((paragraph, i) => (
              <motion.p
                key={paragraph}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="text-base leading-relaxed text-charcoal-300/80 sm:text-lg dark:text-ivory-200/70"
              >
                {paragraph}
              </motion.p>
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-3">
          {PILLARS.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="card card-hover p-6"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-lavender-100 text-lavender-600 dark:bg-lavender-500/15 dark:text-lavender-200">
                <pillar.icon size={20} />
              </div>
              <h3 className="mt-4 font-serif text-lg font-semibold text-charcoal-400 dark:text-ivory-50">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-300/75 dark:text-ivory-200/65">
                {pillar.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
