import { PORTFOLIO_DATA } from '../data/portfolioData';
import { FooterParticles } from './FooterParticles';

export function Footer() {
  const { personal, contact } = PORTFOLIO_DATA;

  return (
    <footer className="no-print relative z-10 border-t border-[#DADCE0] bg-[#F1F3F4] py-14 pb-9 overflow-hidden">
      <FooterParticles />
      <div className="relative z-10 w-full max-w-[1240px] mx-auto px-5 sm:px-6 grid gap-7">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1A73E8] to-[#4285F4] text-white grid place-items-center font-display font-extrabold text-sm shadow-[0_3px_10px_rgba(26,115,232,0.25)]">
              {personal.initials}
            </span>
            <div>
              <div className="font-display font-bold text-[#202124]">{personal.headline}</div>
              <div className="text-[0.84rem] text-[#5F6368]">Aspiring AI Engineer</div>
            </div>
          </div>

          <nav
            className="flex flex-wrap items-center gap-5 text-[0.92rem] text-[#5F6368]"
            aria-label="Footer Navigation"
          >
            <a href="#home" className="hover:text-[#1A73E8] transition-colors">
              Home
            </a>
            <a href="#about" className="hover:text-[#1A73E8] transition-colors">
              About
            </a>
            <a href="#skills" className="hover:text-[#1A73E8] transition-colors">
              Skills
            </a>
            <a href="#projects" className="hover:text-[#1A73E8] transition-colors">
              Projects
            </a>
            <a href="#achievements" className="hover:text-[#1A73E8] transition-colors">
              Achievements
            </a>
            <a href="#contact" className="hover:text-[#1A73E8] transition-colors">
              Contact
            </a>
          </nav>

          <div className="flex flex-wrap items-center gap-5 text-[0.92rem] text-[#5F6368]">
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1A73E8] transition-colors"
            >
              GitHub
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1A73E8] transition-colors"
            >
              LinkedIn
            </a>
            <a href={`mailto:${contact.email}`} className="hover:text-[#1A73E8] transition-colors">
              Email
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#DADCE0] text-[0.85rem] text-[#5F6368]">
          <p
            className="font-display font-semibold text-[#1A73E8]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.24rem)' }}
          >
            {personal.footerStatement}
          </p>
          <span>© 2026 {personal.name}.</span>
        </div>
      </div>
    </footer>
  );
}
