import { Linkedin, Mail } from 'lucide-react';
import { NAV_LINKS, SOCIALS } from '@/data/portfolio';
import { goToSection } from '@/lib/router';

export function Footer() {
  const handleNav = (href: string) => {
    goToSection(href.slice(1));
  };

  return (
    <footer className="border-t border-ivory-300/60 bg-ivory-100/50 py-12 dark:border-charcoal-100/50 dark:bg-charcoal-300/40">
      <div className="container-editorial">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNav('#home');
              }}
              className="font-serif text-2xl font-semibold tracking-tight text-charcoal-400 dark:text-ivory-50"
            >
              Madhurya<span className="text-lavender-500 dark:text-lavender-300">.</span>
            </a>
            <p className="mt-2 max-w-sm text-sm text-charcoal-300/70 dark:text-ivory-200/55">
              Software Engineering × Data Science. Building reliable systems and exploring data.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-5 gap-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(link.href);
                }}
                className="text-sm text-charcoal-300/70 transition-colors hover:text-lavender-600 dark:text-ivory-200/55 dark:hover:text-lavender-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={SOCIALS.email}
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory-300/70 bg-white/60 text-charcoal-300 transition-colors hover:border-lavender-300 hover:text-lavender-600 dark:border-charcoal-100/60 dark:bg-charcoal-200/60 dark:text-ivory-200 dark:hover:border-lavender-400/60 dark:hover:text-lavender-200"
            >
              <Mail size={18} />
            </a>
            <a
              href={SOCIALS.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory-300/70 bg-white/60 text-charcoal-300 transition-colors hover:border-lavender-300 hover:text-lavender-600 dark:border-charcoal-100/60 dark:bg-charcoal-200/60 dark:text-ivory-200 dark:hover:border-lavender-400/60 dark:hover:text-lavender-200"
            >
              <Linkedin size={18} />
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-ivory-300/50 pt-6 text-center text-xs text-charcoal-300/55 dark:border-charcoal-100/40 dark:text-ivory-200/40">
          <p>© {new Date().getFullYear()} Madhurya Koneti. Designed and built with care.</p>
        </div>
      </div>
    </footer>
  );
}
