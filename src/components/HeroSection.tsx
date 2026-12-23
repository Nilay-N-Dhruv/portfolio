import { useEffect, useState } from 'react';
import { ArrowUpRight, Download, Volume2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { HeroThreeScene } from './HeroThreeScene';
import { TiltCard } from './TiltCard';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onOpenResume: () => void;
  onListenIntro: () => void;
}

export function HeroSection({ onOpenResume, onListenIntro }: HeroSectionProps) {
  const roles = PORTFOLIO_DATA.personal.roles;
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState(roles[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const typeDelay = prefersReducedMotion ? 90 : 65;
    const holdDelay = prefersReducedMotion ? 2600 : 2100;
    const deleteDelay = prefersReducedMotion ? 50 : 35;

    const currentRole = roles[roleIndex];
    let timeoutId: number;

    if (!deleting && displayText.length < currentRole.length) {
      timeoutId = window.setTimeout(
        () => setDisplayText(currentRole.slice(0, displayText.length + 1)),
        typeDelay
      );
    } else if (!deleting && displayText.length === currentRole.length) {
      timeoutId = window.setTimeout(() => setDeleting(true), holdDelay);
    } else if (deleting && displayText.length > 0) {
      timeoutId = window.setTimeout(
        () => setDisplayText(currentRole.slice(0, displayText.length - 1)),
        deleteDelay
      );
    } else {
      timeoutId = window.setTimeout(() => {
        setDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 280);
    }

    return () => window.clearTimeout(timeoutId);
  }, [displayText, deleting, roleIndex, roles]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-32 sm:pt-36 pb-20 overflow-hidden bg-white"
    >
      <HeroThreeScene />

      <div className="relative z-10 w-full max-w-[1240px] mx-auto px-5 sm:px-6 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-12 items-center">
        <div className="text-center lg:text-left">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#F1F3F4] border border-[#DADCE0] font-mono-tech text-[0.76rem] font-semibold tracking-[0.14em] text-[#1A73E8] mb-5">
            {PORTFOLIO_DATA.personal.greeting}
          </div>

          <h1
            className="font-display font-bold leading-[1.04] tracking-[-0.03em] text-[#202124] mb-4"
            style={{ fontSize: 'clamp(2.8rem, 6vw, 4.7rem)', textWrap: 'balance' }}
          >
            {PORTFOLIO_DATA.personal.headline}
          </h1>

          <div
            className="flex items-center justify-center lg:justify-start gap-2.5 font-heading font-semibold text-[#1A73E8] min-h-[2.2rem] mb-5"
            style={{ fontSize: 'clamp(1.1rem, 2.2vw, 1.42rem)' }}
            aria-live="polite"
          >
            <span>{displayText}</span>
          </div>

          <p className="text-[1.06rem] sm:text-[1.1rem] text-[#5F6368] max-w-[54ch] mx-auto lg:mx-0 leading-relaxed mb-7">
            {PORTFOLIO_DATA.personal.heroDescription}
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 mb-6">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full btn-primary-nd font-heading text-[0.9rem] font-semibold tracking-[0.01em] whitespace-nowrap shrink-0"
            >
              <span>Explore My Work</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full btn-secondary-nd font-heading text-[0.9rem] font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </button>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full btn-ghost-nd font-heading text-[0.9rem] font-semibold whitespace-nowrap shrink-0"
            >
              <span>Let&apos;s Connect</span>
            </a>
          </div>

          <div className="inline-flex items-center justify-center lg:justify-start flex-wrap gap-3 px-4 py-2.5 rounded-2xl bg-white border border-[#DADCE0] shadow-[0_2px_12px_rgba(32,33,36,0.06)]">
            <span className="text-sm text-[#5F6368]">{PORTFOLIO_DATA.voiceAssistant.greeting}</span>
            <button
              type="button"
              onClick={onListenIntro}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full btn-ghost-nd font-heading text-[0.78rem] font-semibold tracking-[0.03em] whitespace-nowrap cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              <span>Listen to My Introduction</span>
            </button>
          </div>
        </div>

        <div className="flex justify-center items-center">
          <div className="float-slow">
            <TiltCard maxTilt={7}>
              <div className="relative w-[min(370px,84vw)] aspect-[1/1.04] rounded-[30px] p-3 bg-gradient-to-br from-[#1A73E8]/15 via-[#4285F4]/8 to-white border border-[#DADCE0] shadow-[0_20px_50px_rgba(32,33,36,0.12)]">
                <div className="relative w-full h-full rounded-[20px] overflow-hidden bg-[#F1F3F4]">
                  <SafeImage
                    src={PORTFOLIO_DATA.personal.profileImage}
                    alt="Portrait of Nilay Dhruv, Aspiring AI Engineer and Python Developer"
                    fallbackLabel="Nilay Dhruv"
                    loading="eager"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 px-3.5 py-2.5 rounded-2xl bg-white/95 border border-[#DADCE0] shadow-[0_4px_16px_rgba(32,33,36,0.1)] flex items-center justify-between gap-2 text-xs text-[#202124]">
                    <span className="inline-flex items-center gap-2 font-medium truncate">
                      <span className="w-2 h-2 rounded-full bg-[#34A853] shrink-0" aria-hidden="true" />
                      <span className="truncate">{PORTFOLIO_DATA.personal.badgeText}</span>
                    </span>
                    <span className="font-mono-tech text-[#1A73E8] font-medium whitespace-nowrap shrink-0">
                      {PORTFOLIO_DATA.personal.badgeMeta}
                    </span>
                  </div>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}
