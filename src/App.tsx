import { useEffect, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { ProjectDetailModal, ResumeModal } from './components/Modals';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { EstablishmentsSection } from './components/EstablishmentsSection';
import { StackSection } from './components/StackSection';
import { ThemeMode } from './components/ThemeToggle';
import { ProjectItem, StackFilter } from './data/portfolioData';

function getInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem('rodims-theme');
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
  } catch {
    // Ignore storage errors
  }
  return 'dark';
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [activeFilter, setActiveFilter] = useState<StackFilter>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('rodims-theme', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface transition-colors duration-state-change">
      <Navbar />

      <main className="flex-1">
        <Hero
          theme={theme}
          onThemeChange={setTheme}
        />

        <StackSection onFilterSelect={(filter) => setActiveFilter(filter)} />

        <ProjectsSection
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          onSelectProject={(project) => setSelectedProject(project)}
        />

        <ServicesSection onRequestResume={() => setIsResumeModalOpen(true)} />

        <EstablishmentsSection />

        <ContactSection />
      </main>

      <Footer theme={theme} onThemeChange={setTheme} />

      {selectedProject && (
        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}

      {isResumeModalOpen && (
        <ResumeModal
          onClose={() => setIsResumeModalOpen(false)}
        />
      )}
    </div>
  );
}
