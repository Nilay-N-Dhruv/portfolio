import { Brain, Code2, Database, Globe, Smartphone } from 'lucide-react';
import { PORTFOLIO_DATA, type SkillCategory } from '../data/portfolioData';
import { TiltCard } from './TiltCard';

function renderSkillIcon(icon: SkillCategory['icon']) {
  switch (icon) {
    case 'code':
      return <Code2 className="w-5 h-5" />;
    case 'globe':
      return <Globe className="w-5 h-5" />;
    case 'smartphone':
      return <Smartphone className="w-5 h-5" />;
    case 'brain':
      return <Brain className="w-5 h-5" />;
    case 'database':
      return <Database className="w-5 h-5" />;
  }
}

export function SkillsSection() {
  return (
    <section id="skills" className="relative z-10 py-20 sm:py-24 bg-[#F1F3F4]">
      <div className="w-full max-w-[1240px] mx-auto px-5 sm:px-6">
        <div className="max-w-[720px] mb-12">
          <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold tracking-[0.14em] uppercase text-[#1A73E8] mb-3">
            <span className="w-6 h-[2px] rounded bg-[#1A73E8]" aria-hidden="true" />
            <span>Capabilities</span>
          </div>
          <h2
            className="font-display font-bold tracking-[-0.02em] leading-[1.16] text-[#202124]"
            style={{ fontSize: 'clamp(2rem, 3.5vw, 2.85rem)' }}
          >
            MY TECHNICAL ARSENAL
          </h2>
          <p className="mt-3.5 text-[#5F6368] text-[1.03rem] leading-relaxed max-w-[60ch]">
            Languages, frameworks, and AI/computer vision tools used across real projects.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {PORTFOLIO_DATA.skills.map((cat) => (
            <TiltCard key={cat.id} maxTilt={4} className="h-full">
              <article className="glass-card p-5 h-full flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#1A73E8]/10 border border-[#1A73E8]/20 grid place-items-center text-[#1A73E8] shrink-0">
                    {renderSkillIcon(cat.icon)}
                  </div>
                  <h3 className="font-heading text-[1.02rem] font-bold text-[#202124] leading-snug">
                    {cat.category}
                  </h3>
                </div>

                <div className="grid gap-2.5">
                  {cat.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="px-3.5 py-2.5 rounded-xl bg-[#F1F3F4] border border-[#DADCE0] hover:border-[#1A73E8] hover:bg-white transition-all duration-200 hover:translate-x-0.5"
                    >
                      <div className="font-semibold text-[0.92rem] text-[#202124]">{skill.name}</div>
                      <div className="text-[0.78rem] text-[#5F6368] mt-0.5 leading-snug">
                        {skill.note}
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
