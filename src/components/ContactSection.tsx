import { useState, type FormEvent } from 'react';
import { Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export function ContactSection() {
  const { contact } = PORTFOLIO_DATA;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (honeypot.trim()) return;

    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setFeedback({ type: 'error', text: 'Please fill in all fields before sending.' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setFeedback({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }

    try {
      const existing = JSON.parse(localStorage.getItem('nilay_portfolio_inquiries') || '[]');
      existing.unshift({
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim(),
        message: message.trim(),
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem('nilay_portfolio_inquiries', JSON.stringify(existing.slice(0, 10)));
    } catch {
      // Ignore storage errors
    }

    setFeedback({
      type: 'success',
      text: `Thanks ${name.trim()}! Your message draft has been saved locally. You can also send it directly to ${contact.email}.`,
    });

    const mailtoHref = `mailto:${contact.email}?subject=${encodeURIComponent(
      subject.trim()
    )}&body=${encodeURIComponent(
      `From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`
    )}`;
    const link = document.createElement('a');
    link.href = mailtoHref;
    link.click();

    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <section id="contact" className="relative z-10 py-20 sm:py-24 bg-white">
      <div className="w-full max-w-[1240px] mx-auto px-5 sm:px-6">
        <div className="max-w-[720px] mb-12">
          <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold tracking-[0.14em] uppercase text-[#1A73E8] mb-3">
            <span className="w-6 h-[2px] rounded bg-[#1A73E8]" aria-hidden="true" />
            <span>Get In Touch</span>
          </div>
          <h2
            className="font-display font-bold tracking-[-0.02em] leading-[1.16] text-[#202124]"
            style={{ fontSize: 'clamp(2rem, 3.5vw, 2.85rem)', textWrap: 'balance' }}
          >
            {contact.heading}
          </h2>
          <p className="mt-3.5 text-[#5F6368] text-[1.03rem] leading-relaxed">
            {contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-9 items-start">
          <div className="glass-card p-7 grid gap-4">
            <h3 className="font-heading text-xl font-bold text-[#202124]">Direct Channels</h3>
            <p className="text-[0.94rem] text-[#5F6368] leading-relaxed">
              Open to AI/Python internships, collaborative engineering projects, and innovative
              technology builds.
            </p>

            <div className="flex items-center gap-2">
              <a
                href={`mailto:${contact.email}`}
                className="flex-1 flex items-center gap-3.5 px-4 py-3.5 rounded-xl bg-[#F1F3F4] border border-[#DADCE0] hover:border-[#1A73E8] hover:bg-white transition-colors text-[#202124] min-w-0"
              >
                <Mail className="w-5 h-5 text-[#1A73E8] shrink-0" />
                <span className="text-sm font-medium truncate">{contact.email}</span>
              </a>
              <button
                type="button"
                onClick={() => void handleCopyEmail()}
                aria-label="Copy email address"
                className="w-12 h-12 rounded-xl bg-[#F1F3F4] border border-[#DADCE0] hover:border-[#1A73E8] hover:bg-white grid place-items-center text-[#5F6368] hover:text-[#1A73E8] transition-colors shrink-0 cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-[#1E8E3E]" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3.5 px-4 py-3.5 rounded-xl bg-[#F1F3F4] border border-[#DADCE0] hover:border-[#1A73E8] hover:bg-white transition-colors text-[#202124]"
            >
              <Github className="w-5 h-5 text-[#1A73E8] shrink-0" />
              <span className="text-sm font-medium">github.com/{contact.githubUsername}</span>
            </a>

            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3.5 px-4 py-3.5 rounded-xl bg-[#F1F3F4] border border-[#DADCE0] hover:border-[#1A73E8] hover:bg-white transition-colors text-[#202124]"
            >
              <Linkedin className="w-5 h-5 text-[#1A73E8] shrink-0" />
              <span className="text-sm font-medium">linkedin.com/in/nilay-dhruv</span>
            </a>
          </div>

          <form onSubmit={handleSubmit} className="glass-card p-7 grid gap-4" noValidate>
            <input
              type="text"
              name="_gotcha"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="grid gap-1.5">
                <label htmlFor="contact-name" className="text-sm font-semibold text-[#202124]">
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  required
                  className="w-full px-3.5 py-3 rounded-xl bg-white border border-[#DADCE0] text-[#202124] text-[0.94rem] focus:outline-none focus:border-[#1A73E8] focus:ring-2 focus:ring-[#1A73E8]/15"
                />
              </div>

              <div className="grid gap-1.5">
                <label htmlFor="contact-email" className="text-sm font-semibold text-[#202124]">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full px-3.5 py-3 rounded-xl bg-white border border-[#DADCE0] text-[#202124] text-[0.94rem] focus:outline-none focus:border-[#1A73E8] focus:ring-2 focus:ring-[#1A73E8]/15"
                />
              </div>
            </div>

            <div className="grid gap-1.5">
              <label htmlFor="contact-subject" className="text-sm font-semibold text-[#202124]">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Project, internship, or collaboration"
                required
                className="w-full px-3.5 py-3 rounded-xl bg-white border border-[#DADCE0] text-[#202124] text-[0.94rem] focus:outline-none focus:border-[#1A73E8] focus:ring-2 focus:ring-[#1A73E8]/15"
              />
            </div>

            <div className="grid gap-1.5">
              <label htmlFor="contact-message" className="text-sm font-semibold text-[#202124]">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about what you'd like to build..."
                required
                className="w-full px-3.5 py-3 rounded-xl bg-white border border-[#DADCE0] text-[#202124] text-[0.94rem] focus:outline-none focus:border-[#1A73E8] focus:ring-2 focus:ring-[#1A73E8]/15 resize-y"
              />
            </div>

            {feedback && (
              <div
                role="status"
                className={`px-4 py-3 rounded-xl text-sm border ${
                  feedback.type === 'success'
                    ? 'bg-[#34A853]/10 border-[#34A853]/40 text-[#137333]'
                    : 'bg-[#EA4335]/10 border-[#EA4335]/40 text-[#C5221F]'
                }`}
              >
                {feedback.text}
              </div>
            )}

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 btn-primary-nd px-6 py-3.5 rounded-full font-heading text-sm font-semibold cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Send Message</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
