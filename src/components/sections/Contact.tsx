import { motion } from 'framer-motion';
import { ArrowUpRight, Linkedin, Mail, type LucideIcon } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { ContactForm } from '@/components/sections/ContactForm';
import { EMAIL_ADDRESS, SOCIALS } from '@/data/portfolio';

interface ContactLinkProps {
  href: string;
  icon: LucideIcon;
  label: string;
  value: string;
  external?: boolean;
  delay: number;
}

function ContactLink({ href, icon: Icon, label, value, external = false, delay }: ContactLinkProps) {
  return (
    <motion.a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay }}
      className="group card card-hover flex items-center gap-4 p-5 sm:p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender-400"
    >
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-lavender-100 text-lavender-600 transition-colors group-hover:bg-lavender-200/70 dark:bg-lavender-500/15 dark:text-lavender-200 dark:group-hover:bg-lavender-500/25">
        <Icon size={20} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium uppercase tracking-wide text-charcoal-300/60 dark:text-ivory-200/50">{label}</p>
        <p className="mt-1 break-words text-base font-medium text-charcoal-400 transition-colors group-hover:text-lavender-600 dark:text-ivory-50 dark:group-hover:text-lavender-200">
          {value}
        </p>
      </div>
      <ArrowUpRight
        size={18}
        className="shrink-0 text-charcoal-300/50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-ivory-200/40"
        aria-hidden="true"
      />
    </motion.a>
  );
}

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 py-24 md:py-32">
      <div className="container-editorial">
        <SectionHeading
          label="Contact"
          title={
            <>
              Let's <span className="italic text-lavender-500 dark:text-lavender-300">Connect</span>
            </>
          }
          description="Whether you're a recruiter, a hiring manager, or a fellow builder, I'd love to hear from you. Reach out about a role, a collaboration, or an idea you'd like to explore together. I read every message and will reply as soon as I can."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <ContactLink href={`mailto:${EMAIL_ADDRESS}`} icon={Mail} label="Email" value={EMAIL_ADDRESS} delay={0} />
          <ContactLink
            href={SOCIALS.linkedin}
            icon={Linkedin}
            label="LinkedIn"
            value="Madhurya Koneti"
            external
            delay={0.08}
          />
        </div>

        <div className="mt-6">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
