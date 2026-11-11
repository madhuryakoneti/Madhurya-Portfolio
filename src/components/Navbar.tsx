import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, SOCIALS } from '@/data/portfolio';
import { goToSection, usePathname } from '@/lib/router';
import { ThemeToggle } from './ThemeToggle';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>('home');
  const onHome = usePathname() === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const sections = NAV_LINKS.map((l) => l.href.slice(1));
      const current = sections.find((id) => {
        const el = document.getElementById(id);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= 120 && rect.bottom >= 120;
      });
      if (current) setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href: string) => {
    setOpen(false);
    goToSection(href.slice(1));
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? 'border-b border-ivory-300/60 bg-ivory-50/85 backdrop-blur-md dark:border-charcoal-100/50 dark:bg-charcoal-300/85'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <nav className="container-editorial flex h-16 items-center justify-between md:h-20">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNav('#home');
            }}
            className="font-serif text-xl font-semibold tracking-tight text-charcoal-400 dark:text-ivory-50"
          >
            Madhurya<span className="text-lavender-500 dark:text-lavender-300">.</span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = onHome && active === link.href.slice(1);
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(link.href);
                    }}
                    className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-lavender-600 dark:text-lavender-200'
                        : 'text-charcoal-300/80 hover:text-charcoal-400 dark:text-ivory-200/70 dark:hover:text-ivory-50'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 -z-10 rounded-full bg-lavender-100/80 dark:bg-lavender-500/15"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle navigation menu"
              aria-expanded={open}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory-300/70 bg-white/60 text-charcoal-300 transition-colors hover:border-lavender-300 md:hidden dark:border-charcoal-100/60 dark:bg-charcoal-200/60 dark:text-ivory-200"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-b border-ivory-300/60 bg-ivory-50/95 backdrop-blur-md md:hidden dark:border-charcoal-100/50 dark:bg-charcoal-300/95"
          >
            <ul className="container-editorial flex flex-col gap-1 py-4">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(link.href);
                    }}
                    className="block rounded-xl px-4 py-3 text-base font-medium text-charcoal-300 transition-colors hover:bg-lavender-100/60 hover:text-lavender-600 dark:text-ivory-200 dark:hover:bg-lavender-500/10 dark:hover:text-lavender-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="mt-2 flex gap-3 px-4">
                <a
                  href={SOCIALS.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-charcoal-300 underline-offset-4 hover:underline dark:text-ivory-200"
                >
                  LinkedIn
                </a>
                <a
                  href={SOCIALS.email}
                  className="text-sm text-charcoal-300 underline-offset-4 hover:underline dark:text-ivory-200"
                >
                  Email
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
