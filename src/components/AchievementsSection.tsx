
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { TiltCard } from './TiltCard';

export function AchievementsSection() {
  return (
    <section id="achievements" className="relative z-10 py-20 sm:py-24 bg-white">
      <div className="w-full max-w-[1240px] mx-auto px-5 sm:px-6">
        <div className="max-w-[720px] mb-12">
          <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold tracking-[0.14em] uppercase text-[#1A73E8] mb-3">
            <span className="w-6 h-[2px] rounded bg-[#1A73E8]" aria-hidden="true" />
            <span>Recognition</span>
          </div>

          <h2
            className="font-display font-bold tracking-[-0.02em] leading-[1.16] text-[#202124]"
            style={{ fontSize: 'clamp(2rem, 3.5vw, 2.85rem)' }}
          >
            MILESTONES &amp; RECOGNITION
          </h2>

          <p className="mt-3.5 text-[#5F6368] text-[1.03rem] leading-relaxed max-w-[60ch]">
            Verified competitions, workshops, and industry internships across AI, robotics, and
            full-stack Python development.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PORTFOLIO_DATA.achievements.map((item) => (
            <TiltCard key={item.id} maxTilt={4} className="h-full">
              <article className="glass-card p-6 h-full flex flex-col gap-3">

                <div className="flex items-center justify-between gap-2 text-[0.76rem] font-mono-tech">
                  <span className="font-semibold text-[#1A73E8]">{item.badge}</span>
                  <span className="text-[#5F6368] shrink-0">{item.date}</span>
                </div>

                <h3 className="font-heading text-[1.15rem] font-bold leading-snug text-[#202124]">
                  {item.title}
                </h3>

                <div className="text-sm font-semibold text-[#1E8E3E]">
                  {item.organization}
                </div>

                <p className="text-[0.94rem] text-[#5F6368] leading-relaxed flex-1">
                  {item.description}
                </p>

                <ul className="grid gap-1.5 pt-2 border-t border-[#E8EAED]">
                  {item.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="text-[0.86rem] text-[#202124] pl-4 relative leading-snug"
                    >
                      <span className="absolute left-0 text-[#1A73E8]" aria-hidden="true">
                        ▹
                      </span>
                      {hl}
                    </li>
                  ))}
                </ul>

                {/* View Patent Button */}
                {'patentUrl' in item && item.patentUrl && (
                  <div className="pt-3 mt-1 border-t border-[#E8EAED]">
                    <a
                      href={item.patentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#1A73E8] text-white text-sm font-semibold hover:bg-[#1557B0] transition-all duration-300 shadow-sm hover:shadow-md"
                    >
                      View Patent
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                )}

              </article>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
