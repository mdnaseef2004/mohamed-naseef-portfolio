import { FormEvent, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface CollabDrawerProps {
  open: boolean;
  onClose: () => void;
}

interface FormState {
  fullName: string;
  email: string;
  message: string;
  source: string;
}

export function CollabDrawer({ open, onClose }: CollabDrawerProps) {
  const shouldReduceMotion = useReducedMotion();
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    message: '',
    source: '',
  });

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const buildWhatsappHref = () => {
    const parts: string[] = [];
    if (form.fullName.trim()) parts.push(`Name: ${form.fullName.trim()}`);
    if (form.email.trim()) parts.push(`Email: ${form.email.trim()}`);
    if (form.message.trim()) parts.push(`Message: ${form.message.trim()}`);
    if (form.source.trim()) parts.push(`How I found you: ${form.source.trim()}`);

    if (parts.length === 0) {
      return PROFILE.contact.whatsapp;
    }

    const text = encodeURIComponent(
      `Hi Mohamed Naseef, let's connect!\n\n${parts.join('\n')}`
    );
    return `${PROFILE.contact.whatsapp}?text=${text}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    window.open(buildWhatsappHref(), '_blank', 'noopener,noreferrer');
  };

  const fieldClassName =
    'h-15 sm:h-16 w-full rounded-[12px] border border-[#DFE1E0] bg-white px-5 text-[16px] sm:text-[17px] text-[#001524] placeholder-[#B9B9B9] outline-none transition-colors duration-300 hover:border-[#A8AEB3] focus:border-[#001524]';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex justify-end bg-black/30"
          role="dialog"
          aria-modal="true"
          aria-label="Let's Collab Contact Drawer"
        >
          <motion.aside
            id="contact-drawer"
            initial={shouldReduceMotion ? { opacity: 0 } : { x: '100%' }}
            animate={shouldReduceMotion ? { opacity: 1 } : { x: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative h-[100dvh] w-full overflow-y-auto overscroll-contain bg-white shadow-[0_0_80px_rgba(117,117,117,0.25)] sm:w-[min(552px,100%)] sm:rounded-l-[24px]"
          >
            {/* Circular Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close contact drawer"
              className="fixed top-6 right-5 z-10 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#F2F4F7] text-[#0A0B0E] transition-colors hover:bg-[#E7EAEE] sm:absolute sm:top-9 sm:right-9"
            >
              <X className="h-5 w-5" strokeWidth={1.75} />
            </button>

            <div className="mx-auto flex min-h-full w-[min(326px,calc(100%-48px))] flex-col items-center justify-center pt-24 pb-12 sm:w-[400px] sm:pt-28 lg:w-[424px]">
              {/* Email Header */}
              <p className="text-center text-[17px] font-light text-[#343A40] sm:text-[18px]">
                Email me
              </p>
              <a
                href={PROFILE.contact.emailHref}
                className="mt-2.5 text-center font-display text-[20px] font-normal leading-none text-black underline-offset-4 hover:underline sm:text-[24px]"
              >
                {PROFILE.contact.email}
              </a>

              {/* "or" Divider */}
              <div className="relative my-7 flex w-full items-center justify-center">
                <div className="h-[1px] w-full bg-[#DCDCDC]" />
                <span className="absolute bg-white px-2.5 text-[15px] font-light text-[#343A40] sm:text-[16px]">
                  or
                </span>
              </div>

              {/* Contact Form (without human-verification widget) */}
              <form
                onSubmit={handleSubmit}
                noValidate
                className="flex w-full flex-col items-center gap-4"
              >
                <div className="w-full">
                  <label htmlFor="contact-name" className="sr-only">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.fullName}
                    onChange={(e) => {
                      setForm({ ...form, fullName: e.target.value });
                    }}
                    placeholder="Name"
                    className={fieldClassName}
                  />
                </div>

                <div className="w-full">
                  <label htmlFor="contact-email" className="sr-only">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                    }}
                    placeholder="Email"
                    className={fieldClassName}
                  />
                </div>

                <div className="w-full">
                  <label htmlFor="contact-message" className="sr-only">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={form.message}
                    onChange={(e) => {
                      setForm({ ...form, message: e.target.value });
                    }}
                    placeholder="Message"
                    className="h-[136px] w-full resize-none rounded-[12px] border border-[#DFE1E0] bg-white p-5 text-[16px] leading-snug text-[#001524] placeholder-[#B9B9B9] outline-none transition-colors duration-300 hover:border-[#A8AEB3] focus:border-[#001524] sm:h-[140px] sm:text-[17px]"
                  />
                </div>

                <div className="w-full">
                  <label htmlFor="contact-source" className="sr-only">
                    How did you find me?
                  </label>
                  <input
                    id="contact-source"
                    name="source"
                    type="text"
                    value={form.source}
                    onChange={(e) => setForm({ ...form, source: e.target.value })}
                    placeholder="How did you find me?"
                    className={fieldClassName}
                  />
                </div>

                <p className="mt-2 text-center text-[16px] font-light text-[#343A40] sm:text-[18px]">
                  Keep smiling, as it&apos;s Sunnah.
                </p>

                <a
                  href={buildWhatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex h-15 w-[220px] cursor-pointer items-center justify-center rounded-full bg-black text-[18px] font-normal text-white transition-all duration-300 hover:bg-[#001524] sm:h-16 sm:text-[20px]"
                >
                  Let&apos;s Talk
                </a>
              </form>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
