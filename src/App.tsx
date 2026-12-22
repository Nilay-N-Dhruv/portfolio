import { useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { AchievementsSection } from './components/AchievementsSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { GitHubSection } from './components/GitHubSection';
import { InnovationSection } from './components/InnovationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { VoiceAssistantPanel } from './components/VoiceAssistantPanel';
import { ResumeModal } from './components/ResumeModal';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [autoPlaySignal, setAutoPlaySignal] = useState(0);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      glow.style.opacity = '1';
      glow.style.transform = `translate3d(${e.clientX - 170}px, ${e.clientY - 170}px, 0)`;
    };
    const onLeave = () => {
      glow.style.opacity = '0';
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  const handleListenIntro = () => {
    setAssistantOpen(true);
    setAutoPlaySignal((n) => n + 1);
  };

  return (
    <div className="relative min-h-screen bg-white text-[#202124]">
      <div className="ambient-grid fixed inset-0 pointer-events-none z-0" aria-hidden="true" />
      <div
        ref={glowRef}
        className="cursor-glow-layer fixed top-0 left-0 w-[340px] h-[340px] rounded-full pointer-events-none z-[1] opacity-0 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(circle, rgba(26, 115, 232, 0.06) 0%, rgba(26, 115, 232, 0.02) 40%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <Navbar onOpenResume={() => setResumeOpen(true)} />

      <main>
        <HeroSection
          onOpenResume={() => setResumeOpen(true)}
          onListenIntro={handleListenIntro}
        />
        <AboutSection />
        <AchievementsSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <GitHubSection />
        <InnovationSection />
        <ContactSection />
      </main>

      <Footer />

      <VoiceAssistantPanel
        open={assistantOpen}
        onToggleOpen={setAssistantOpen}
        autoPlaySignal={autoPlaySignal}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
