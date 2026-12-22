import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Pause, Play, Square, Volume2, VolumeX, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface VoiceAssistantPanelProps {
  open: boolean;
  onToggleOpen: (open: boolean) => void;
  autoPlaySignal: number;
}

export function VoiceAssistantPanel({
  open,
  onToggleOpen,
  autoPlaySignal,
}: VoiceAssistantPanelProps) {
  const { voiceAssistant } = PORTFOLIO_DATA;
  const [status, setStatus] = useState<'Ready' | 'Speaking' | 'Paused' | 'Muted'>('Ready');
  const [muted, setMuted] = useState(false);
  const [questionInput, setQuestionInput] = useState('');
  const [faqAnswer, setFaqAnswer] = useState<string | null>(null);

  const stopSpeech = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setStatus(muted ? 'Muted' : 'Ready');
  }, [muted]);

  const speakText = useCallback(
    (text: string) => {
      if (muted || typeof window === 'undefined' || !('speechSynthesis' in window)) {
        setStatus(muted ? 'Muted' : 'Ready');
        return;
      }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      utterance.onstart = () => setStatus('Speaking');
      utterance.onend = () => setStatus('Ready');
      utterance.onerror = () => setStatus('Ready');
      window.speechSynthesis.speak(utterance);
      setStatus('Speaking');
    },
    [muted]
  );

  useEffect(() => {
    if (autoPlaySignal > 0) {
      speakText(voiceAssistant.script);
    }
  }, [autoPlaySignal, speakText, voiceAssistant.script]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handlePause = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.pause();
      setStatus('Paused');
    }
  };

  const handleResume = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.resume();
      setStatus('Speaking');
    }
  };

  const handleToggleMute = () => {
    setMuted((prev) => {
      const next = !prev;
      if (next && typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        setStatus('Muted');
      } else {
        setStatus('Ready');
      }
      return next;
    });
  };

  const answerQuery = (query: string) => {
    const q = query.trim().toLowerCase();
    if (!q) return;
    const match = voiceAssistant.faqs.find(
      (item) =>
        item.question.toLowerCase().includes(q) ||
        item.keywords.some((kw) => q.includes(kw))
    );
    const reply = match
      ? match.answer
      : 'Here is a quick overview: Nilay Dhruv is an aspiring AI Engineer and Python Developer studying B.Tech IT at Gandhinagar University. Try asking about his skills, SkillSetra AI, achievements, education, or contact details.';
    setFaqAnswer(reply);
  };

  const handleFaqSubmit = (e: FormEvent) => {
    e.preventDefault();
    answerQuery(questionInput);
    setQuestionInput('');
  };

  return (
    <div className="no-print">
      {/* Compact floating launcher */}
      {!open && (
        <button
          type="button"
          onClick={() => onToggleOpen(true)}
          aria-label="Open Portfolio Voice and FAQ Panel"
          className="fixed right-5 bottom-5 z-[70] inline-flex items-center gap-2.5 px-4 py-3 rounded-full btn-primary-nd font-heading text-sm font-semibold shadow-[0_8px_24px_rgba(26,115,232,0.34)] cursor-pointer"
        >
          <Volume2 className="w-4 h-4" />
          <span className="hidden sm:inline">Voice &amp; FAQ</span>
        </button>
      )}

      {/* Assistant Panel */}
      {open && (
        <aside
          aria-label="Portfolio Voice and FAQ Assistant"
          className="fixed right-4 sm:right-6 bottom-5 z-[70] w-[min(390px,calc(100vw-32px))] max-h-[min(600px,calc(100vh-100px))] flex flex-col overflow-hidden bg-white border border-[#DADCE0] rounded-[24px] shadow-[0_20px_56px_rgba(32,33,36,0.18)]"
        >
          <div className="px-4 py-3.5 border-b border-[#DADCE0] flex items-center justify-between gap-2.5">
            <div>
              <div className="font-heading font-bold text-[0.98rem] text-[#202124]">
                Nilay&apos;s Portfolio Guide
              </div>
              <div className="font-mono-tech text-[0.7rem] text-[#5F6368]">
                Voice intro · Verified portfolio FAQ
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                stopSpeech();
                onToggleOpen(false);
              }}
              aria-label="Close voice and FAQ panel"
              className="w-8 h-8 rounded-full grid place-items-center text-[#5F6368] hover:bg-[#F1F3F4] hover:text-[#202124] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 overflow-y-auto grid gap-3.5">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-xs font-semibold text-[#1A73E8]">{status}</span>
              <div
                className={`flex items-center gap-1 h-6 ${
                  status === 'Speaking' ? 'soundwave-speaking' : ''
                }`}
                aria-hidden="true"
              >
                <span className="soundwave-bar" />
                <span className="soundwave-bar" />
                <span className="soundwave-bar" />
                <span className="soundwave-bar" />
                <span className="soundwave-bar" />
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => speakText(voiceAssistant.script)}
                className="inline-flex items-center gap-1.5 btn-primary-nd px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Play</span>
              </button>
              <button
                type="button"
                onClick={handlePause}
                className="inline-flex items-center gap-1.5 btn-secondary-nd px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer"
              >
                <Pause className="w-3.5 h-3.5" />
                <span>Pause</span>
              </button>
              <button
                type="button"
                onClick={handleResume}
                className="inline-flex items-center gap-1.5 btn-secondary-nd px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer"
              >
                <span>Resume</span>
              </button>
              <button
                type="button"
                onClick={stopSpeech}
                className="inline-flex items-center gap-1.5 btn-secondary-nd px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer"
              >
                <Square className="w-3 h-3" />
                <span>Stop</span>
              </button>
              <button
                type="button"
                onClick={handleToggleMute}
                className="inline-flex items-center gap-1.5 btn-ghost-nd px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer"
              >
                {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                <span>{muted ? 'Unmute' : 'Mute'}</span>
              </button>
            </div>

            <div className="p-3 rounded-xl bg-[#F1F3F4] border border-[#DADCE0] text-[0.83rem] text-[#5F6368] leading-relaxed">
              {voiceAssistant.script}
            </div>

            <div>
              <div className="font-mono-tech text-[0.72rem] font-semibold text-[#1A73E8] mb-2">
                QUICK PORTFOLIO FAQ
              </div>
              <div className="flex flex-wrap gap-2">
                {voiceAssistant.faqs.map((faq) => (
                  <button
                    key={faq.question}
                    type="button"
                    onClick={() => setFaqAnswer(faq.answer)}
                    className="px-3 py-1.5 rounded-full bg-[#1A73E8]/8 border border-[#1A73E8]/25 text-[0.76rem] font-medium text-[#1A73E8] hover:bg-[#1A73E8]/15 hover:border-[#1A73E8] text-left transition-colors cursor-pointer"
                  >
                    {faq.question}
                  </button>
                ))}
              </div>
            </div>

            {faqAnswer && (
              <div className="p-3 rounded-xl bg-[#1A73E8]/6 border border-[#1A73E8]/25 text-[0.86rem] text-[#202124] leading-relaxed">
                {faqAnswer}
              </div>
            )}

            <form onSubmit={handleFaqSubmit} className="flex gap-2">
              <input
                type="text"
                value={questionInput}
                onChange={(e) => setQuestionInput(e.target.value)}
                placeholder="Ask about skills, projects, contact..."
                className="flex-1 min-w-0 px-3 py-2 rounded-xl bg-white border border-[#DADCE0] text-[#202124] text-[0.84rem] focus:outline-none focus:border-[#1A73E8]"
              />
              <button
                type="submit"
                className="btn-primary-nd px-4 py-2 rounded-full text-xs font-semibold shrink-0 cursor-pointer"
              >
                Ask
              </button>
            </form>
          </div>
        </aside>
      )}
    </div>
  );
}
