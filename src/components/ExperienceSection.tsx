import { PORTFOLIO_DATA } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section id="experience" className="relative z-10 py-20 sm:py-24 bg-[#F1F3F4]">
      <div className="w-full max-w-[1240px] mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Experience Column */}
          <div>
            <div className="mb-8">
              <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold tracking-[0.14em] uppercase text-[#1A73E8] mb-3">
                <span className="w-6 h-[2px] rounded bg-[#1A73E8]" aria-hidden="true" />
                <span>Experience</span>
              </div>
              <h2
                className="font-display font-bold tracking-[-0.02em] leading-[1.16] text-[#202124]"
                style={{ fontSize: 'clamp(1.85rem, 3vw, 2.45rem)' }}
              >
                MY PROFESSIONAL JOURNEY
              </h2>
            </div>

            <div className="relative pl-7 grid gap-6">
              <div
                className="absolute left-[7px] top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#1A73E8] via-[#1A73E8]/30 to-[#DADCE0]"
                aria-hidden="true"
              />
              {PORTFOLIO_DATA.experience.map((exp) => (
                <article key={exp.id} className="glass-card p-6 relative">
                  <span
                    className="absolute -left-7 top-6 w-4 h-4 rounded-full bg-white border-[3px] border-[#1A73E8] shadow-[0_0_0_4px_rgba(26,115,232,0.14)]"
                    aria-hidden="true"
                  />
                  <div className="font-mono-tech text-[0.76rem] font-semibold text-[#1A73E8] mb-1.5">
                    {exp.period} · {exp.location}
                  </div>
                  <h3 className="font-heading text-[1.15rem] font-bold text-[#202124]">
                    {exp.role}
                  </h3>
                  <div className="text-[0.94rem] font-semibold text-[#5F6368] mb-3">
                    {exp.company} ({exp.type})
                  </div>
                  <ul className="grid gap-1.5 text-[0.92rem] text-[#5F6368]">
                    {exp.points.map((pt) => (
                      <li key={pt} className="pl-4 relative leading-relaxed">
                        <span className="absolute left-0 text-[#1A73E8]" aria-hidden="true">
                          •
                        </span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          {/* Education Column */}
          <div id="education">
            <div className="mb-8">
              <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold tracking-[0.14em] uppercase text-[#1A73E8] mb-3">
                <span className="w-6 h-[2px] rounded bg-[#1A73E8]" aria-hidden="true" />
                <span>Academics</span>
              </div>
              <h2
                className="font-display font-bold tracking-[-0.02em] leading-[1.16] text-[#202124]"
                style={{ fontSize: 'clamp(1.85rem, 3vw, 2.45rem)' }}
              >
                EDUCATION &amp; LEARNING
              </h2>
            </div>

            <div className="relative pl-7 grid gap-6">
              <div
                className="absolute left-[7px] top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#1A73E8] via-[#1A73E8]/30 to-[#DADCE0]"
                aria-hidden="true"
              />
              {PORTFOLIO_DATA.education.map((edu) => (
                <article key={edu.id} className="glass-card p-6 relative">
                  <span
                    className="absolute -left-7 top-6 w-4 h-4 rounded-full bg-white border-[3px] border-[#1A73E8] shadow-[0_0_0_4px_rgba(26,115,232,0.14)]"
                    aria-hidden="true"
                  />
                  <div className="font-mono-tech text-[0.76rem] font-semibold text-[#1A73E8] mb-1.5">
                    {edu.period} · {edu.status}
                  </div>
                  <h3 className="font-heading text-[1.15rem] font-bold text-[#202124]">
                    {edu.degree}
                  </h3>
                  <div className="text-[0.94rem] font-semibold text-[#5F6368] mb-2.5">
                    {edu.institution}
                  </div>
                  <p className="text-[0.92rem] text-[#5F6368] leading-relaxed">{edu.details}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
