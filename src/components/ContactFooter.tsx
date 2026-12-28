import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Globe,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { EDITOR_PROFILE } from '../data/portfolioData';
import { SignatureMark } from './SignatureMark';

interface ContactFooterProps {
  onOpenBooking: () => void;
}

const CONNECT_CHANNELS = [
  { label: 'Vimeo Archive', handle: 'vimeo.com/russellsheikh', href: '#work' },
  { label: 'YouTube Reels', handle: 'youtube.com/@russellsheikh', href: '#work' },
  { label: 'Instagram', handle: '@russell.cuts', href: '#work' },
  { label: 'LinkedIn', handle: 'in/russellsheikh', href: '#contact' },
];

export function ContactFooter({ onOpenBooking }: ContactFooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EDITOR_PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <footer id="contact" className="bg-[#0a0808] pt-8 pb-12 sm:pb-16 scroll-mt-20">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start pb-12 border-b border-[#261417]">
          {/* Left: Let's Collaborate */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-[#e8d9c5] leading-none">
              Let&apos;s Collaborate
            </h2>
            <p className="mt-3 text-sm text-[#b09e90] max-w-sm leading-relaxed">
              Have raw footage ready for an edit, a launch spot coming up, or need a reliable finishing partner? Let&apos;s talk.
            </p>

            <div className="mt-6 space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#c2413a] shrink-0" />
                <a
                  href={`mailto:${EDITOR_PROFILE.email}`}
                  className="text-[#e8d9c5] hover:text-[#c2413a] transition-colors"
                >
                  {EDITOR_PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-[#b09e90] hover:text-[#e8d9c5] border border-[#341d20] hover:border-[#c2413a] rounded-sm transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3 text-[#c2413a]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3 text-[#b09e90]">
                <Phone className="w-4 h-4 text-[#c2413a] shrink-0" />
                <span>{EDITOR_PROFILE.phone}</span>
              </div>

              <div className="flex items-center gap-3 text-[#b09e90]">
                <MapPin className="w-4 h-4 text-[#c2413a] shrink-0" />
                <span>{EDITOR_PROFILE.location}</span>
              </div>

              <div className="flex items-center gap-3 text-[#b09e90]">
                <Globe className="w-4 h-4 text-[#c2413a] shrink-0" />
                <span>{EDITOR_PROFILE.website}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenBooking}
              className="mt-7 inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#f4eadc] bg-[#9e2a2b] hover:bg-[#b83735] rounded-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8d9c5]"
            >
              Send a Project Brief
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* Center: Connect Channels */}
          <div className="lg:col-span-4">
            <h3 className="font-display text-3xl font-extrabold text-[#e8d9c5] leading-none mb-5">
              Connect Online
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {CONNECT_CHANNELS.map((channel) => (
                <a
                  key={channel.label}
                  href={channel.href}
                  className="group flex items-center justify-between gap-3 px-4 py-3 bg-[#140d0e] border border-[#2d181b] hover:border-[#6e2d2d] transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#e8d9c5] group-hover:text-[#f4eadc]">
                      {channel.label}
                    </p>
                    <p className="text-xs text-[#8f7f73] truncate">{channel.handle}</p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#8f7f73] group-hover:text-[#c2413a] shrink-0 transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Right: Editorial Closing Motto & Signature */}
          <div className="lg:col-span-3 flex flex-col lg:items-end lg:text-right justify-between h-full">
            <div className="relative">
              <svg
                viewBox="0 0 24 24"
                className="w-9 h-9 text-[#c2413a]/70 mb-4 lg:ml-auto"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 1L14.5 9.5L23 12L14.5 14.5L12 23L9.5 14.5L1 12L9.5 9.5L12 1Z" />
              </svg>
              <p className="font-display text-4xl sm:text-5xl font-extrabold text-[#e8d9c5] leading-[0.9] tracking-[0.02em] italic">
                {EDITOR_PROFILE.closingMotto.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
            </div>
            <div className="mt-6 text-[#e8d9c5]/75">
              <SignatureMark className="w-40 h-10" />
            </div>
          </div>
        </div>

        {/* Quiet bottom copyright line */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#8f7f73]">
          <p>© {new Date().getFullYear()} {EDITOR_PROFILE.name}. All rights reserved.</p>
          <p>Commercial Editing · Music Videos · Documentary · Color Grading</p>
        </div>
      </div>
    </footer>
  );
}
