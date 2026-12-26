import { useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import { PROFILE } from '../data/profile';
import naseefProfile from '../assets/naseef-profile.png';

interface ResumeDockProps {
  onDownloadCV: () => void;
  hidden?: boolean;
}

export function ResumeDock({ onDownloadCV, hidden = false }: ResumeDockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = PROFILE.contact.emailHref;
    }
  };

  return (
    <div
      className={`pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-3 transition-all duration-300 ease-out sm:bottom-6 sm:px-4 ${
        hidden ? 'translate-y-24 opacity-0' : 'translate-y-0 opacity-100'
      }`}
    >
      <div className="pointer-events-auto flex max-w-full items-center gap-2.5 rounded-full bg-[#050505] py-2 pr-3.5 pl-2 text-white shadow-[0_18px_42px_rgba(0,0,0,0.3)] ring-1 ring-white/10 min-[390px]:gap-3 min-[390px]:py-2.5 min-[390px]:pr-4.5 min-[390px]:pl-2.5 sm:gap-4.5 sm:py-3 sm:pr-7 sm:pl-3 lg:gap-5 lg:py-3 lg:pr-8 lg:pl-3">
        {/* Profile Portrait Avatar on Electric Green Halo */}
        <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#2BFF06] ring-1 ring-black/15 min-[390px]:h-10 min-[390px]:w-10 sm:h-12 sm:w-12 lg:h-[54px] lg:w-[54px]">
          <img
            src={naseefProfile}
            alt="Mohamed Naseef N."
            className="h-full w-full scale-[1.06] select-none object-cover object-top grayscale contrast-[1.15] brightness-[1.04]"
            draggable={false}
          />
        </div>

        <span className="whitespace-nowrap font-display text-[13px] font-medium tracking-tight text-white min-[390px]:text-[14px] sm:text-[16.5px] lg:text-[18px]">
          Hey! Take the resume with you
        </span>

        <div className="flex shrink-0 items-center gap-1 border-l border-white/18 pl-2 min-[390px]:gap-1.5 min-[390px]:pl-2.5 sm:gap-2.5 sm:pl-4">
          <button
            type="button"
            onClick={onDownloadCV}
            aria-label="Download Resume PDF"
            title="Download Resume (Mohamed_Naseef_CV.pdf)"
            className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-[#2BFF06] sm:h-10 sm:w-10 lg:h-11 lg:w-11"
          >
            <Download className="h-4.5 w-4.5 sm:h-5 sm:w-5 lg:h-5.5 lg:w-5.5" strokeWidth={1.75} />
          </button>

          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label="Copy Email Address"
            title={copied ? 'Copied mdnasef2004@gmail.com!' : 'Copy Email Address'}
            className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-[#2BFF06] sm:h-10 sm:w-10 lg:h-11 lg:w-11"
          >
            {copied ? (
              <Check className="h-4.5 w-4.5 text-[#2BFF06] sm:h-5 sm:w-5 lg:h-5.5 lg:w-5.5" strokeWidth={1.75} />
            ) : (
              <Copy className="h-4.5 w-4.5 sm:h-5 sm:w-5 lg:h-5.5 lg:w-5.5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
