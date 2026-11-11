import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { BackToTop } from '@/components/BackToTop';
import { HomePage } from '@/components/pages/HomePage';
import { ProjectPage } from '@/components/pages/ProjectPage';
import { NotFoundPage } from '@/components/pages/NotFoundPage';
import { getProjectBySlug } from '@/data/projects';
import { usePathname } from '@/lib/router';
import { useTheme } from '@/hooks/useTheme';

function renderRoute(pathname: string) {
  if (pathname === '/') return <HomePage />;

  const match = /^\/projects\/([^/]+)\/?$/.exec(pathname);
  const project = match ? getProjectBySlug(match[1]) : undefined;
  if (project) return <ProjectPage project={project} />;

  return <NotFoundPage />;
}

function App() {
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-ivory-50 text-charcoal-400 transition-colors duration-300 dark:bg-charcoal-300 dark:text-ivory-50">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>{renderRoute(pathname)}</main>
      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;
