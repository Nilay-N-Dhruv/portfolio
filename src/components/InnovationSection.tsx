import { Github } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

export function InnovationSection() {
  const { innovation } = PORTFOLIO_DATA;

  return (
    <section id="innovation" className="relative z-10 py-20 sm:py-24 bg-[#F1F3F4]">
      <div className="w-full max-w-[1240px] mx-auto px-5 sm:px-6">
        <div className="max-w-[760px] mb-12">
          <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold tracking-[0.14em] uppercase text-[#1A73E8] mb-3">
            <span className="w-6 h-[2px] rounded bg-[#1A73E8]" aria-hidden="true" />
            <span>Vision &amp; Research</span>
          </div>
          <h2
            className="font-display font-bold tracking-[-0.02em] leading-[1.16] text-[#202124]"
            style={{ fontSize: 'clamp(2rem, 3.5vw, 2.85rem)', textWrap: 'balance' }}
          >
            {innovation.heading}
          </h2>
          <p className="mt-3.5 text-[#5F6368] text-[1.03rem] leading-relaxed max-w-[60ch]">
            {innovation.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-9 items-center">
          <div className="glass-card overflow-hidden bg-white flex flex-col">
            <div className="relative aspect-[16/9] w-full bg-[#F7FCF8] overflow-hidden border-b border-[#DADCE0]">
              <SafeImage
                src="/assets/aistudio/image_cb6b09e9.png"
                alt="SkillSetra — Competency intelligence platform preview"
                fallbackLabel="SkillSetra & Applied AI"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="px-5 py-4 bg-white flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-mono-tech text-[0.72rem] font-semibold text-[#1A73E8]">
                  {innovation.spotlight.badge}
                </div>
                <div className="font-heading font-bold text-[#202124]">
                  {innovation.spotlight.title}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={innovation.spotlight.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center btn-primary-nd px-4 py-2 rounded-full font-heading text-xs font-semibold whitespace-nowrap"
                >
                  <span>Live</span>
                </a>
                <a
                  href={innovation.spotlight.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 btn-secondary-nd px-3.5 py-2 rounded-full font-heading text-xs font-semibold whitespace-nowrap"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {innovation.interests.map((interest) => (
              <div key={interest.title} className="glass-card p-5">
                <h3 className="font-heading text-base font-bold text-[#1A73E8] mb-1.5">
                  {interest.title}
                </h3>
                <p className="text-[0.88rem] text-[#5F6368] leading-relaxed">
                  {interest.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
