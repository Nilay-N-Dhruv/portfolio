import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const { personal, contact, about, experience, education, skills, achievements, projects } =
    PORTFOLIO_DATA;

  const handleDownloadText = () => {
    const lines = [
      `${personal.name} — Aspiring AI Engineer & Python Developer`,
      `Email: ${contact.email} | GitHub: ${contact.github} | LinkedIn: ${contact.linkedin}`,
      '',
      'SUMMARY',
      about.currentFocus.description,
      '',
      'EXPERIENCE',
      ...experience.flatMap((e) => [
        `${e.role} — ${e.company} (${e.period}, ${e.location})`,
        ...e.points.map((p) => `  - ${p}`),
        '',
      ]),
      'EDUCATION',
      ...education.map((ed) => `${ed.degree} — ${ed.institution} (${ed.period})`),
      '',
      'SKILLS',
      ...skills.map((s) => `${s.category}: ${s.items.map((i) => i.name).join(', ')}`),
      '',
      'ACHIEVEMENTS',
      ...achievements.map((a) => `- ${a.title} (${a.organization}, ${a.date})`),
      '',
      'SELECTED PROJECTS',
      ...projects.map(
        (p) => `- ${p.title} [${p.technologies.join(', ')}]: ${p.shortDescription} (${p.githubUrl})`
      ),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Nilay_Dhruv_Resume.txt';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-[95] bg-[#202124]/60 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Nilay Dhruv Resume"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[820px] max-h-[90vh] flex flex-col bg-white border border-[#DADCE0] rounded-[24px] shadow-[0_24px_64px_rgba(32,33,36,0.24)] overflow-hidden">
        <div className="no-print px-6 py-4 border-b border-[#DADCE0] bg-[#F1F3F4] flex flex-wrap items-center justify-between gap-3">
          <div className="font-heading font-bold text-[#202124]">Resume Preview</div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 btn-primary-nd px-4 py-2 rounded-full text-xs font-semibold cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadText}
              className="inline-flex items-center gap-1.5 btn-secondary-nd px-4 py-2 rounded-full text-xs font-semibold cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download TXT</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="w-9 h-9 rounded-full bg-white border border-[#DADCE0] text-[#202124] grid place-items-center hover:border-[#1A73E8] hover:text-[#1A73E8] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div id="resume-print-area" className="p-6 sm:p-9 overflow-y-auto space-y-6 text-[#202124]">
          <header className="border-b border-[#DADCE0] pb-5">
            <h2 className="font-display text-3xl font-bold tracking-tight">{personal.name}</h2>
            <p className="text-[#1A73E8] font-heading font-semibold text-base mt-1">
              Aspiring AI Engineer &amp; Python Developer
            </p>
            <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs font-mono-tech text-[#5F6368] mt-2.5">
              <span>{contact.email}</span>
              <span aria-hidden="true">·</span>
              <span>github.com/{contact.githubUsername}</span>
              <span aria-hidden="true">·</span>
              <span>Gandhinagar University</span>
            </div>
          </header>

          <section>
            <h3 className="font-mono-tech text-xs font-semibold tracking-[0.12em] uppercase text-[#1A73E8] mb-2">
              Summary
            </h3>
            <p className="text-sm text-[#5F6368] leading-relaxed">
              {about.currentFocus.description}
            </p>
          </section>

          <section>
            <h3 className="font-mono-tech text-xs font-semibold tracking-[0.12em] uppercase text-[#1A73E8] mb-3">
              Experience
            </h3>
            <div className="space-y-4">
              {experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="font-heading font-bold text-sm">
                      {exp.role} — {exp.company}
                    </div>
                    <div className="font-mono-tech text-xs text-[#5F6368]">
                      {exp.period} · {exp.location}
                    </div>
                  </div>
                  <ul className="mt-1.5 space-y-1 text-sm text-[#5F6368]">
                    {exp.points.map((pt) => (
                      <li key={pt} className="pl-4 relative">
                        <span className="absolute left-0 text-[#1A73E8]" aria-hidden="true">
                          •
                        </span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h3 className="font-mono-tech text-xs font-semibold tracking-[0.12em] uppercase text-[#1A73E8] mb-2.5">
                Education
              </h3>
              <div className="space-y-2.5 text-sm">
                {education.map((ed) => (
                  <div key={ed.id}>
                    <div className="font-semibold text-[#202124]">{ed.degree}</div>
                    <div className="text-[#5F6368] text-xs">
                      {ed.institution} · {ed.period}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-mono-tech text-xs font-semibold tracking-[0.12em] uppercase text-[#1A73E8] mb-2.5">
                Technical Skills
              </h3>
              <div className="space-y-1.5 text-sm text-[#5F6368]">
                {skills.map((cat) => (
                  <div key={cat.id}>
                    <span className="font-semibold text-[#202124]">{cat.category}: </span>
                    {cat.items.map((i) => i.name).join(', ')}
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section>
            <h3 className="font-mono-tech text-xs font-semibold tracking-[0.12em] uppercase text-[#1A73E8] mb-2.5">
              Achievements &amp; Recognition
            </h3>
            <ul className="space-y-1.5 text-sm text-[#5F6368]">
              {achievements.map((a) => (
                <li key={a.id} className="pl-4 relative">
                  <span className="absolute left-0 text-[#1A73E8]" aria-hidden="true">
                    ▹
                  </span>
                  <span className="font-semibold text-[#202124]">{a.title}</span> —{' '}
                  {a.organization} ({a.date})
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="font-mono-tech text-xs font-semibold tracking-[0.12em] uppercase text-[#1A73E8] mb-2.5">
              Selected Projects
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              {projects.slice(0, 6).map((p) => (
                <div key={p.id} className="p-3 rounded-xl bg-[#F1F3F4] border border-[#DADCE0]">
                  <div className="font-semibold text-[#202124]">{p.title}</div>
                  <div className="text-xs font-mono-tech text-[#1A73E8] mt-0.5">
                    {p.technologies.join(' · ')}
                  </div>
                  <div className="text-xs text-[#5F6368] mt-1">{p.shortDescription}</div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
