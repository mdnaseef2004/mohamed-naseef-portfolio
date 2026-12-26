import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Instagram } from 'lucide-react';
import { PROFILE } from '../data/profile';
import naseefProfile from '../assets/naseef-profile.png';

const GREETINGS = [
  'Salam!',
  'Hello!',
  'Hola!',
  'Bonjour!',
  'Namaste!',
  'Ciao!',
  'Olá!',
  'Merhaba!',
];

const INTEREST_PILLS = [
  'AI-Assisted Development',
  'CRM Systems',
  'Workflow Automation',
  'Python & SQL',
  'React & Web Apps',
  'Digital Operations',
];

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

export function AboutPage() {
  const shouldReduceMotion = useReducedMotion();
  const [greetingIdx, setGreetingIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion || paused) return;
    const timer = window.setInterval(() => {
      setGreetingIdx((prev) => (prev + 1) % GREETINGS.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion, paused]);

  return (
    <section
      aria-label="About Mohamed Naseef"
      className="relative min-h-[calc(100vh-5rem)] bg-[#FDFEFD] px-6 pt-8 pb-32 sm:min-h-[calc(100vh-7rem)] sm:px-10 sm:pb-36 lg:min-h-[calc(100vh-8rem)] lg:px-14 lg:pt-12 lg:pb-32"
    >
      <div className="mx-auto flex max-w-[1220px] flex-col items-center">
        {/* Center Editorial Column */}
        <div className="mt-4 flex max-w-[820px] flex-col items-center text-center sm:mt-8 lg:mt-6">
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[2.25rem] font-normal leading-[1.03] tracking-[-0.03em] text-black sm:text-[3.1rem] md:text-[3.6rem] lg:text-[4.15rem]"
          >
            Beyond Administration.
            <br />
            Into Innovation.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-[330px] text-[16px] font-light leading-[1.52] text-[#343A40] sm:mt-7 sm:max-w-[600px] sm:text-[19px] lg:max-w-[680px] lg:text-[22px]"
          >
            I&apos;m Mohamed Naseef, a BCA graduate and builder working across
            digital operations, CRM systems, and workflow automation — turning
            everyday manual processes into practical software solutions.
          </motion.p>

          {/* Interests Label */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 text-[14px] font-light text-[#001524]/60 sm:mt-11 sm:text-[17px] lg:text-[19px]"
          >
            Things I&apos;m Currently into
          </motion.p>

          {/* 6 Interest Pills */}
          <ul className="mt-5 flex max-w-[350px] flex-wrap items-center justify-center gap-x-2.5 gap-y-3 sm:mt-6 sm:max-w-[620px] sm:gap-x-2.5 sm:gap-y-3.5 lg:max-w-[700px]">
            {INTEREST_PILLS.map((pill, idx) => (
              <motion.li
                key={pill}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.19 + idx * 0.045,
                  duration: 0.38,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <span className="inline-flex items-center rounded-full bg-[#F6F6F6] px-3.5 py-2.5 text-[13.5px] font-medium tracking-[-0.025em] text-[#343A40] transition-colors duration-200 hover:bg-[#ECEEF2] sm:px-4.5 sm:py-3 sm:text-[15px] lg:text-[16px]">
                  {pill}
                </span>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Bottom Baseline: Portrait + Connect Pill (WhatsApp & Instagram icons only) across Mobile, Tablet, and Desktop */}
        <div className="mt-12 flex w-full flex-col items-center gap-8 lg:mt-0">
          {/* Portrait Card + Rotating Neon-Green Speech Bubble */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:fixed lg:right-10 lg:bottom-6 lg:z-30 xl:right-14"
          >
            {/* Interactive Portrait Frame (click to pause/resume greeting rotation) */}
            <button
              type="button"
              onClick={() => setPaused((prev) => !prev)}
              aria-pressed={paused}
              aria-label={paused ? 'Resume greeting animation' : 'Pause greeting animation'}
              title={paused ? 'Click to resume greeting' : 'Click to pause greeting'}
              className="group relative block h-[296px] w-[216px] cursor-pointer overflow-hidden rounded-[22px] bg-[#EEF1F6] shadow-[0_12px_32px_rgba(10,11,14,0.06)] transition-transform duration-300 hover:-translate-y-1 sm:h-[310px] sm:w-[228px] lg:h-[286px] lg:w-[172px] xl:h-[304px] xl:w-[184px]"
            >
              <img
                src={naseefProfile}
                alt="Mohamed Naseef N."
                className="h-full w-full select-none object-cover object-top pt-2"
                draggable={false}
              />
            </button>

            {/* Neon-Green Rotating Greeting Bubble overlapping top-left corner */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.29, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              aria-live="polite"
              className="pointer-events-none absolute top-11 -left-11 flex h-[38px] items-center justify-center overflow-hidden rounded-[20px_22px_5px_20px] bg-[#2BFF06] px-4 text-[16px] font-normal text-black shadow-[0_6px_18px_rgba(43,255,6,0.28)] sm:top-12 sm:-left-12 lg:top-10 lg:-left-16 lg:h-[44px] lg:rounded-[22px_22px_5px_22px] lg:px-5 lg:text-[18px]"
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={GREETINGS[greetingIdx]}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.34, ease: 'easeOut' }}
                  className="whitespace-nowrap leading-none"
                >
                  {GREETINGS[greetingIdx]}
                </motion.span>
              </AnimatePresence>
            </motion.div>
          </motion.div>

          {/* Connect Pill (WhatsApp & Instagram icons only, no phone number or ID shown) — visible on Mobile, Tablet & Desktop */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex h-[68px] items-center gap-4 rounded-full bg-[#F7F7F9] px-5 shadow-[0_6px_20px_rgba(10,11,14,0.04)] sm:h-[74px] sm:gap-5 sm:px-6 lg:fixed lg:bottom-6 lg:left-10 lg:z-30 lg:h-[78px] xl:left-14"
          >
            <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#737373] sm:text-[12px]">
              Connect
            </span>

            <span className="h-8 w-[1px] bg-[#E2E4E9]" aria-hidden="true" />

            <div className="flex items-center gap-3">
              <a
                href={PROFILE.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Connect on WhatsApp"
                title="Connect on WhatsApp"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#25D366] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#25D366] hover:text-white sm:h-12 sm:w-12"
              >
                <WhatsAppIcon className="h-5.5 w-5.5" />
              </a>

              <a
                href={PROFILE.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Connect on Instagram"
                title="Connect on Instagram"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#E4405F] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E4405F] hover:text-white sm:h-12 sm:w-12"
              >
                <Instagram className="h-5.5 w-5.5" strokeWidth={1.9} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
