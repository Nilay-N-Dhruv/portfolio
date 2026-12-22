import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface NavbarProps {
  onOpenResume: () => void;
}

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#achievements', label: 'Achievements' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar({ onOpenResume }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('main section[id]'));
    if (!sections.length || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-38% 0px -52% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`no-print fixed left-1/2 -translate-x-1/2 z-50 w-[calc(100%-24px)] sm:w-[calc(100%-32px)] max-w-[1240px] rounded-full border border-[#DADCE0] transition-all duration-300 ${
          scrolled
            ? 'top-2.5 bg-white shadow-[0_10px_30px_rgba(32,33,36,0.1)]'
            : 'top-4 bg-white/95 shadow-[0_4px_20px_rgba(32,33,36,0.06)]'
        }`}
      >
        <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-2.5 sm:py-3">
          <a
            href="#home"
            className="inline-flex items-center gap-3 font-display font-bold text-base sm:text-[1.08rem] tracking-[0.03em] text-[#202124] whitespace-nowrap shrink-0"
            aria-label="Nilay Dhruv Home"
          >
            <span className="w-9 h-9 sm:w-[40px] sm:h-[40px] rounded-xl bg-gradient-to-br from-[#1A73E8] to-[#4285F4] text-white grid place-items-center font-extrabold text-sm sm:text-base shadow-[0_3px_10px_rgba(26,115,232,0.25)]">
              {PORTFOLIO_DATA.personal.initials}
            </span>
            <span>{PORTFOLIO_DATA.personal.headline}</span>
          </a>

          <nav className="hidden lg:flex items-center gap-1.5" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`px-3.5 py-2 rounded-full text-[0.9rem] transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#1A73E8] bg-[#1A73E8]/10 font-semibold'
                      : 'text-[#5F6368] hover:text-[#202124] hover:bg-[#F1F3F4] font-medium'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenResume}
              className="hidden sm:inline-flex items-center justify-center btn-primary-nd px-5 py-2.5 rounded-full font-heading text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              Resume
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open mobile navigation"
              aria-expanded={mobileOpen}
              className="lg:hidden w-10 h-10 rounded-xl border border-[#DADCE0] bg-white grid place-items-center text-[#202124] hover:border-[#1A73E8] hover:text-[#1A73E8] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        className={`no-print fixed inset-0 z-[65] bg-white flex flex-col items-center justify-center gap-4 p-8 transition-opacity duration-200 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-label="Mobile Navigation"
        aria-hidden={!mobileOpen}
      >
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          aria-label="Close mobile menu"
          className="absolute top-6 right-6 w-11 h-11 rounded-full border border-[#DADCE0] bg-white text-[#202124] grid place-items-center hover:border-[#1A73E8] hover:text-[#1A73E8] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMobileOpen(false)}
            className={`font-display text-2xl font-semibold px-5 py-2 rounded-full transition-colors ${
              activeId === link.href.slice(1) ? 'text-[#1A73E8] bg-[#1A73E8]/10' : 'text-[#202124]'
            }`}
          >
            {link.label}
          </a>
        ))}

        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onOpenResume();
          }}
          className="mt-4 btn-primary-nd px-7 py-3 rounded-full font-heading text-base font-semibold cursor-pointer"
        >
          View &amp; Download Resume
        </button>
      </div>
    </>
  );
}
