import { PORTFOLIO_DATA } from '../data/portfolioData';
import { TiltCard } from './TiltCard';
import { SafeImage } from './SafeImage';

export function AboutSection() {
  const { about, personal } = PORTFOLIO_DATA;

  return (
    <section id="about" className="relative z-10 py-20 sm:py-24 bg-[#F1F3F4]">
      <div className="w-full max-w-[1240px] mx-auto px-5 sm:px-6">
        <div className="max-w-[720px] mb-12">
          <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold tracking-[0.14em] uppercase text-[#1A73E8] mb-3">
            <span className="w-6 h-[2px] rounded bg-[#1A73E8]" aria-hidden="true" />
            <span>About Me</span>
          </div>
          <h2
            className="font-display font-bold tracking-[-0.02em] leading-[1.16] text-[#202124]"
            style={{ fontSize: 'clamp(2rem, 3.5vw, 2.85rem)' }}
          >
            {about.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-12 items-start">
          <div className="flex justify-center">
            <TiltCard maxTilt={6}>
              <div className="w-[min(360px,85vw)] aspect-[4/4.3] rounded-[28px] p-[3px] bg-gradient-to-br from-[#1A73E8] to-[#4285F4] shadow-[0_20px_50px_rgba(32,33,36,0.12),0_10px_30px_rgba(26,115,232,0.14)]">
                <div className="w-full h-full rounded-[25px] overflow-hidden bg-[#E8EAED]">
                  <SafeImage
                    src={personal.profileImage}
                    alt="Nilay Dhruv portrait"
                    fallbackLabel="Nilay Dhruv"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </TiltCard>
          </div>

          <div>
            <div className="space-y-4 text-[#5F6368] text-[1.03rem] leading-relaxed">
              {about.introduction.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="my-6 p-5 sm:p-6 rounded-2xl bg-white border border-[#DADCE0] shadow-[0_2px_12px_rgba(32,33,36,0.06)]">
              <div className="font-mono-tech text-[0.75rem] font-semibold tracking-[0.14em] text-[#1A73E8] mb-2">
                {about.currentFocus.label}
              </div>
              <p className="text-sm sm:text-[0.95rem] text-[#5F6368] leading-relaxed mb-4">
                {about.currentFocus.description}
              </p>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-sm font-medium text-[#202124]">
                {about.currentFocus.items.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-2.5">
                    <span>{item}</span>
                    {idx < about.currentFocus.items.length - 1 && (
                      <span className="text-[#80868B]" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-7">
              {about.highlights.map((h) => (
                <div key={h.title} className="glass-card p-4">
                  <div className="font-mono-tech text-[0.72rem] font-semibold text-[#1A73E8] uppercase tracking-[0.1em]">
                    {h.title}
                  </div>
                  <div className="font-heading font-semibold text-[0.96rem] text-[#202124] mt-1.5 leading-snug">
                    {h.value}
                  </div>
                  <div className="text-[0.82rem] text-[#5F6368] mt-1">{h.detail}</div>
                </div>
              ))}
            </div>

            <div className="grid gap-3.5">
              {about.journeyTimeline.map((item) => (
                <div
                  key={item.title}
                  className="px-5 py-4 rounded-xl bg-white border border-[#DADCE0] shadow-[0_1px_3px_rgba(32,33,36,0.05)]"
                >
                  <div className="font-mono-tech text-[0.74rem] font-semibold text-[#1A73E8]">
                    {item.period}
                  </div>
                  <div className="font-heading font-semibold text-base text-[#202124] mt-0.5">
                    {item.title}
                  </div>
                  <p className="text-sm text-[#5F6368] mt-1">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
