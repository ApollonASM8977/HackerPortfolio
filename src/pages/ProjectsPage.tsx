// © 2026 Aboubacar Sidick Meite (ApollonASM8977) — All Rights Reserved
import { ChevronLeft } from 'lucide-react';
import { ProjectsSection, PROJECTS } from '../components/ProjectsSection';
import { useT } from '../i18n/lang';
import type { Page } from '../App';

export function ProjectsPage({ navigate }: { navigate: (p: Page) => void }) {
  const t = useT();
  return (
    <div className="relative z-10 min-h-screen flex flex-col">
      <div className="sticky top-0 z-50 flex items-center gap-4 px-6 py-4
                      border-b border-[#0f1923] bg-[#070b10]/95 backdrop-blur-sm">
        <button className="back-btn" onClick={() => navigate('home')}>
          <ChevronLeft className="w-4 h-4" />{t('home', 'accueil')}
        </button>
        <span className="text-[#1e2d42] text-xs" aria-hidden="true">·</span>
        <span className="mono text-[#808080] text-xs">projects.sh</span>
        <div className="ml-auto">
          <span className="mono text-[#a855f7] text-xs">{t(`${PROJECTS.length} projects`, `${PROJECTS.length} projets`)}</span>
        </div>
      </div>
      <ProjectsSection />
    </div>
  );
}

