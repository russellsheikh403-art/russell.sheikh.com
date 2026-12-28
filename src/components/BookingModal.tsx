import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { EDITOR_PROFILE } from '../data/portfolioData';

interface BookingModalProps {
  isOpen: boolean;
  initialProjectRef?: string;
  onClose: () => void;
}

const PROJECT_TYPES = [
  'Commercial / Brand Film',
  'Music Video',
  'Documentary / YouTube Film',
  'Short-Form Reels Package',
  'Color Grading Only',
];

export function BookingModal({
  isOpen,
  initialProjectRef = '',
  onClose,
}: BookingModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [timeline, setTimeline] = useState('Within 2–3 weeks');
  const [brief, setBrief] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      if (initialProjectRef) {
        setBrief(`Interested in a cut with a similar pace and grade to "${initialProjectRef}".`);
      }
    }
  }, [isOpen, initialProjectRef]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Send a project brief"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060405]/90 backdrop-blur-sm p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-[#120b0c] border border-[#3a1f22] p-6 sm:p-8 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#261417]">
          <div>
            <h2 className="font-display text-4xl font-extrabold text-[#e8d9c5] leading-none">
              Start a Project
            </h2>
            <p className="mt-1.5 text-sm text-[#b09e90]">
              Share footage details and deadline — replies within 24 hours.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close form"
            className="w-9 h-9 border border-[#341d20] hover:border-[#e8d9c5] text-[#e8d9c5] flex items-center justify-center rounded-sm shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="py-10 text-center flex flex-col items-center">
            <CheckCircle2 className="w-11 h-11 text-[#c2413a] mb-4" />
            <h3 className="font-display text-3xl font-extrabold text-[#e8d9c5]">
              Brief Received
            </h3>
            <p className="mt-2 text-sm text-[#b09e90] max-w-xs leading-relaxed">
              Thanks, {name}. Your {projectType.toLowerCase()} note is ready — you can also email footage links directly to{' '}
              <span className="text-[#e8d9c5]">{EDITOR_PROFILE.email}</span>.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-7 px-6 py-2.5 text-sm font-semibold text-[#f4eadc] bg-[#9e2a2b] hover:bg-[#b83735] rounded-sm transition-colors cursor-pointer"
            >
              Return to Portfolio
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="brief-name"
                  className="block text-xs font-medium text-[#b09e90] mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="brief-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Mercer"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#0b0708] border border-[#341d20] focus:border-[#c2413a] text-[#e8d9c5] placeholder:text-[#6b5c54] rounded-sm outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="brief-email"
                  className="block text-xs font-medium text-[#b09e90] mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="brief-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@studio.com"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#0b0708] border border-[#341d20] focus:border-[#c2413a] text-[#e8d9c5] placeholder:text-[#6b5c54] rounded-sm outline-none transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="brief-type"
                  className="block text-xs font-medium text-[#b09e90] mb-1.5"
                >
                  Edit Type
                </label>
                <select
                  id="brief-type"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#0b0708] border border-[#341d20] focus:border-[#c2413a] text-[#e8d9c5] rounded-sm outline-none transition-colors"
                >
                  {PROJECT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="brief-timeline"
                  className="block text-xs font-medium text-[#b09e90] mb-1.5"
                >
                  Target Delivery
                </label>
                <select
                  id="brief-timeline"
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#0b0708] border border-[#341d20] focus:border-[#c2413a] text-[#e8d9c5] rounded-sm outline-none transition-colors"
                >
                  <option value="Rush (3–5 days)">Rush (3–5 days)</option>
                  <option value="Within 2–3 weeks">Within 2–3 weeks</option>
                  <option value="Next month">Next month</option>
                  <option value="Ongoing retainer">Ongoing retainer</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="brief-notes"
                className="block text-xs font-medium text-[#b09e90] mb-1.5"
              >
                Footage &amp; Direction
              </label>
              <textarea
                id="brief-notes"
                rows={4}
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                placeholder="Share runtime, deliverables (16:9 / 9:16), reference mood, or camera format..."
                className="w-full px-3.5 py-2.5 text-sm bg-[#0b0708] border border-[#341d20] focus:border-[#c2413a] text-[#e8d9c5] placeholder:text-[#6b5c54] rounded-sm outline-none transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 text-sm font-semibold text-[#f4eadc] bg-[#9e2a2b] hover:bg-[#b83735] rounded-sm transition-colors cursor-pointer"
            >
              Send Project Brief
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
