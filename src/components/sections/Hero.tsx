import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Linkedin, MapPin } from 'lucide-react';
import { SOCIALS } from '@/data/portfolio';
import { goToSection } from '@/lib/router';

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-28 md:pt-36">
      {/* ambient blobs */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-lavender-200/50 blur-3xl dark:bg-lavender-500/10" />
        <div className="absolute right-0 top-40 h-80 w-80 rounded-full bg-sage-200/50 blur-3xl dark:bg-sage-500/10" />
      </div>

      <div className="container-editorial grid items-center gap-12 pb-20 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:pb-32">
        {/* text column */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-ivory-300/70 bg-white/60 px-4 py-1.5 text-xs font-medium tracking-wide text-charcoal-300/80 backdrop-blur-sm dark:border-charcoal-100/60 dark:bg-charcoal-200/60 dark:text-ivory-200/80"
          >
            <span className="h-2 w-2 rounded-full bg-sage-400" />
            Available for opportunities
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="eyebrow mt-6 text-lavender-500 dark:text-lavender-300"
          >
            Software Engineering × Data Science
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-3 font-serif text-4xl font-semibold leading-[1.05] tracking-tight text-charcoal-400 sm:text-6xl md:text-7xl dark:text-ivory-50"
          >
            Hello, I'm <br className="hidden sm:block" />
            <span className="italic text-lavender-500 dark:text-lavender-300">Madhurya.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mt-6 max-w-xl font-serif text-2xl leading-snug text-charcoal-300 sm:text-3xl dark:text-ivory-100"
          >
            I build things with code & curiosity.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.26 }}
            className="mt-5 max-w-lg text-base leading-relaxed text-charcoal-300/75 sm:text-lg dark:text-ivory-200/70"
          >
            Software Engineering × Data Science. Passionate about building reliable systems,
            exploring data and solving meaningful problems.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.34 }}
            className="mt-6 inline-flex items-center gap-2 text-sm text-charcoal-300/70 dark:text-ivory-200/60"
          >
            <MapPin size={16} className="text-sage-400" />
            Stony Brook University
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.42 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <button
              type="button"
              onClick={() => goToSection('projects')}
              className="group inline-flex items-center gap-2 rounded-full bg-charcoal-400 px-6 py-3 text-sm font-medium text-ivory-50 transition-all hover:bg-charcoal-300 hover:shadow-lg dark:bg-lavender-400 dark:text-charcoal-400 dark:hover:bg-lavender-300"
            >
              Explore My Work
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </button>
            <button
              type="button"
              onClick={() => goToSection('contact')}
              className="inline-flex items-center gap-2 rounded-full border border-ivory-300 bg-white/60 px-6 py-3 text-sm font-medium text-charcoal-300 backdrop-blur-sm transition-all hover:border-lavender-300 hover:text-lavender-600 dark:border-charcoal-100/60 dark:bg-charcoal-200/60 dark:text-ivory-100 dark:hover:border-lavender-400/60 dark:hover:text-lavender-200"
            >
              Let's Connect
            </button>
            <a
              href={SOCIALS.email}
              className="inline-flex items-center gap-2 rounded-full border border-sage-300/70 bg-sage-100/50 px-6 py-3 text-sm font-medium text-sage-500 backdrop-blur-sm transition-all hover:border-sage-400 hover:text-sage-500 dark:border-sage-500/30 dark:bg-sage-500/10 dark:text-sage-300 dark:hover:border-sage-400/60"
            >
              Say Hello
              <ArrowUpRight size={16} />
            </a>

            <div className="ml-1 flex items-center gap-2">
              <a
                href={SOCIALS.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory-300/70 bg-white/60 text-charcoal-300 transition-colors hover:border-lavender-300 hover:text-lavender-600 dark:border-charcoal-100/60 dark:bg-charcoal-200/60 dark:text-ivory-200 dark:hover:border-lavender-400/60 dark:hover:text-lavender-200"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* portrait column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative mx-auto w-full max-w-sm lg:max-w-none"
        >
          <div className="relative aspect-[4/5] w-full">
            {/* decorative frame */}
            <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2.5rem] border border-lavender-300/60 dark:border-lavender-500/30" />
            <div className="absolute inset-0 -translate-x-3 -translate-y-3 rounded-[2.5rem] border border-sage-300/60 dark:border-sage-500/30" />

            <div className="absolute inset-0 overflow-hidden rounded-[2.5rem] border border-ivory-300/70 bg-gradient-to-br from-lavender-100 via-ivory-100 to-sage-100 dark:border-charcoal-100/60 dark:from-charcoal-100 dark:via-charcoal-200 dark:to-charcoal-100">
              <img
                src="/assets/images/Warm_Portrait_with_Clear_Glasses.png"
                alt="Portrait of Madhurya Koneti"
                width={1087}
                height={1447}
                className="h-full w-full object-cover"
                style={{ objectPosition: '50% 18%' }}
              />
            </div>

            {/* floating chip */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-5 -left-3 rounded-2xl border border-ivory-300/70 bg-white/90 px-4 py-3 shadow-lg backdrop-blur-md dark:border-charcoal-100/60 dark:bg-charcoal-200/90"
            >
              <p className="text-xs font-medium text-charcoal-300/60 dark:text-ivory-200/50">
                Currently
              </p>
              <p className="text-sm font-semibold text-charcoal-400 dark:text-ivory-50">
                MS in Computer Science
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
