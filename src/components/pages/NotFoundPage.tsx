import { ArrowLeft } from 'lucide-react';
import { Link } from '@/lib/router';

export function NotFoundPage() {
  return (
    <section className="container-editorial flex min-h-[70vh] flex-col items-start justify-center gap-6 pt-28 pb-24">
      <p className="eyebrow text-lavender-500 dark:text-lavender-300">Page not found</p>
      <h1 className="font-serif text-4xl font-semibold leading-[1.1] text-charcoal-400 sm:text-5xl dark:text-ivory-50">
        We couldn't find that page.
      </h1>
      <p className="max-w-md text-base leading-relaxed text-charcoal-300/80 dark:text-ivory-200/70">
        The link may be out of date, or the project may have moved. You can head back to the homepage and browse everything there.
      </p>
      <Link
        to="/"
        className="group inline-flex items-center gap-2 rounded-full bg-charcoal-400 px-6 py-3 text-sm font-medium text-ivory-50 transition-all hover:bg-charcoal-300 hover:shadow-lg dark:bg-lavender-400 dark:text-charcoal-400 dark:hover:bg-lavender-300"
      >
        <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-0.5" />
        Back to home
      </Link>
    </section>
  );
}
