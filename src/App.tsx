import { useEffect, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import {
  DiscoveryCallModal,
  NoteReaderModal,
  ProjectDetailModal,
  ResumeModal,
} from './components/Modals';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { StackSection } from './components/StackSection';
import { ThemeMode } from './components/ThemeToggle';
import { WritingSection } from './components/WritingSection';
import { EngineeringNote, ProjectItem, StackFilter } from './data/portfolioData';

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
  const [selectedNote, setSelectedNote] = useState<EngineeringNote | null>(null);
  const [callModalSubject, setCallModalSubject] = useState<string | null>(null);
  const [isCallModalOpen, setIsCallModalOpen] = useState(false);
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

  const openDiscoveryCall = (subject?: string) => {
    setSelectedProject(null);
    setSelectedNote(null);
    setIsResumeModalOpen(false);
    setCallModalSubject(subject || null);
    setIsCallModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface transition-colors duration-state-change">
      <Navbar onBookCall={() => openDiscoveryCall()} />

      <main className="flex-1">
        <Hero
          onBookCall={() => openDiscoveryCall()}
          theme={theme}
          onThemeChange={setTheme}
        />

        <StackSection onFilterSelect={(filter) => setActiveFilter(filter)} />

        <ProjectsSection
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          onSelectProject={(project) => setSelectedProject(project)}
          onRequestWalkthrough={(project) => openDiscoveryCall(project.title)}
        />

        <ServicesSection
          onBookDiscoveryCall={() => openDiscoveryCall()}
          onRequestResume={() => setIsResumeModalOpen(true)}
        />

        <WritingSection onSelectNote={(note) => setSelectedNote(note)} />

        <ContactSection onBookCall={() => openDiscoveryCall()} />
      </main>

      <Footer theme={theme} onThemeChange={setTheme} />

      {selectedProject && (
        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onRequestWalkthrough={(project) => openDiscoveryCall(project.title)}
        />
      )}

      {selectedNote && (
        <NoteReaderModal
          note={selectedNote}
          onClose={() => setSelectedNote(null)}
          onDiscuss={(topic) => openDiscoveryCall(topic)}
        />
      )}

      {isCallModalOpen && (
        <DiscoveryCallModal
          initialSubject={callModalSubject || undefined}
          onClose={() => {
            setIsCallModalOpen(false);
            setCallModalSubject(null);
          }}
        />
      )}

      {isResumeModalOpen && (
        <ResumeModal
          onClose={() => setIsResumeModalOpen(false)}
          onBookCall={() => openDiscoveryCall('Senior Full-Stack Role')}
        />
      )}
    </div>
  );
}
