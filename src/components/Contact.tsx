import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Copy,
  Check,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/profile';

interface FormState {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmissionStatus =
  | { type: 'idle' }
  | { type: 'submitting' }
  | { type: 'sent'; message: string }
  | { type: 'unconfigured'; message: string }
  | { type: 'error'; message: string };

/**
 * Future backend / email integration hook:
 * Set VITE_CONTACT_ENDPOINT in .env to enable automated POST delivery.
 * When unconfigured, the UI avoids showing a fake success state and
 * offers a direct mailto fallback instead.
 */
async function dispatchContactPayload(
  payload: FormState
): Promise<{ ok: boolean; configured: boolean; error?: string }> {
  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;
  if (!endpoint) {
    return { ok: false, configured: false };
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      return {
        ok: false,
        configured: true,
        error: `Delivery service returned status ${response.status}.`,
      };
    }

    return { ok: true, configured: true };
  } catch {
    return {
      ok: false,
      configured: true,
      error: 'Network error while attempting to send your message.',
    };
  }
}

export function Contact() {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmissionStatus>({ type: 'idle' });
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailPattern.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = 'Please add a short subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.';
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus({ type: 'idle' });
      return;
    }

    setStatus({ type: 'submitting' });
    const result = await dispatchContactPayload(form);

    if (result.ok) {
      setStatus({
        type: 'sent',
        message: 'Thank you — your message has been delivered.',
      });
      setForm({ fullName: '', email: '', subject: '', message: '' });
      return;
    }

    if (!result.configured) {
      setStatus({
        type: 'unconfigured',
        message:
          'Form validation passed, and this form is ready for backend/email endpoint integration (VITE_CONTACT_ENDPOINT). Message delivery is not configured yet—please use the direct email option below.',
      });
      return;
    }

    setStatus({
      type: 'error',
      message: result.error || 'Unable to send message right now.',
    });
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(form.subject.trim() || 'Portfolio Inquiry');
    const body = encodeURIComponent(
      `Name: ${form.fullName}\nEmail: ${form.email}\n\n${form.message}`
    );
    return `mailto:${PROFILE.contact.email}?subject=${subject}&body=${body}`;
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard may be blocked in restricted contexts
    }
  };

  return (
    <section
      id="contact"
      className="relative border-b border-[#F5F6F8]/10 bg-[#101114] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Direct Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#4D7CFE]">
              06 / CONTACT
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-[#F5F6F8] sm:text-5xl">
              {PROFILE.contact.headline}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#969BA5]">
              {PROFILE.contact.supportingText}
            </p>

            {/* Clickable Contact Cards */}
            <div className="mt-10 space-y-3">
              <a
                href={PROFILE.contact.phoneHref}
                className="group flex items-center justify-between rounded-xl border border-[#F5F6F8]/10 bg-[#151A24]/60 p-4 transition-colors hover:border-[#4D7CFE]/60"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#F5F6F8]/10 bg-[#101114]">
                    <Phone className="h-4 w-4 text-[#4D7CFE]" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#969BA5]">
                      Phone
                    </p>
                    <p className="text-sm font-medium text-[#F5F6F8]">
                      {PROFILE.contact.phone}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#969BA5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#4D7CFE]" />
              </a>

              <div className="flex items-center justify-between rounded-xl border border-[#F5F6F8]/10 bg-[#151A24]/60 p-4 transition-colors hover:border-[#4D7CFE]/60">
                <a
                  href={PROFILE.contact.emailHref}
                  className="flex flex-1 items-center gap-3.5"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#F5F6F8]/10 bg-[#101114]">
                    <Mail className="h-4 w-4 text-[#4D7CFE]" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#969BA5]">
                      Email
                    </p>
                    <p className="text-sm font-medium text-[#F5F6F8]">
                      {PROFILE.contact.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#F5F6F8]/10 bg-[#101114] text-[#969BA5] transition-colors hover:text-[#F5F6F8]"
                >
                  {copiedEmail ? (
                    <Check className="h-3.5 w-3.5 text-[#4D7CFE]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-[#F5F6F8]/10 bg-[#151A24]/60 p-4 transition-colors hover:border-[#4D7CFE]/60"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#F5F6F8]/10 bg-[#101114]">
                    <Linkedin className="h-4 w-4 text-[#4D7CFE]" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#969BA5]">
                      LinkedIn
                    </p>
                    <p className="text-sm font-medium text-[#F5F6F8]">
                      mohamed-naseef-n
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#969BA5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#4D7CFE]" />
              </a>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-xl border border-[#F5F6F8]/10 bg-[#151A24]/40 p-4">
                  <MapPin className="h-4 w-4 shrink-0 text-[#4D7CFE]" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#969BA5]">
                      Location
                    </p>
                    <p className="text-xs font-medium text-[#F5F6F8]">
                      {PROFILE.contact.location}
                    </p>
                  </div>
                </div>

                {PROFILE.contact.githubUrl ? (
                  <a
                    href={PROFILE.contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-[#F5F6F8]/10 bg-[#151A24]/40 p-4 transition-colors hover:border-[#4D7CFE]/60"
                  >
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#969BA5]">
                        GitHub
                      </p>
                      <p className="text-xs font-medium text-[#F5F6F8]">
                        View Repositories
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#4D7CFE]" />
                  </a>
                ) : (
                  <div className="flex items-center rounded-xl border border-dashed border-[#F5F6F8]/16 bg-[#101114] p-4">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#969BA5]">
                        GitHub
                      </p>
                      <p className="font-mono text-xs text-[#969BA5]">
                        [ADD GITHUB URL]
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-[#F5F6F8]/12 bg-[#151A24]/55 p-6 sm:p-8 lg:p-10"
            >
              <div className="mb-6 flex items-center justify-between border-b border-[#F5F6F8]/10 pb-4">
                <h3 className="font-display text-xl font-semibold text-[#F5F6F8]">
                  Send a Direct Message
                </h3>
                <span className="font-mono text-[11px] text-[#969BA5]">
                  {PROFILE.fullName}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-fullName"
                    className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#969BA5]"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-fullName"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => {
                      setForm({ ...form, fullName: e.target.value });
                      if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                    }}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-[#F5F6F8]/12 bg-[#101114] px-4 py-3 text-sm text-[#F5F6F8] placeholder-[#969BA5]/50 outline-none transition-colors focus:border-[#4D7CFE]"
                    aria-invalid={Boolean(errors.fullName)}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#969BA5]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#F5F6F8]/12 bg-[#101114] px-4 py-3 text-sm text-[#F5F6F8] placeholder-[#969BA5]/50 outline-none transition-colors focus:border-[#4D7CFE]"
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#969BA5]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => {
                    setForm({ ...form, subject: e.target.value });
                    if (errors.subject) setErrors({ ...errors, subject: undefined });
                  }}
                  placeholder="Project inquiry, opportunity, or collaboration"
                  className="w-full rounded-xl border border-[#F5F6F8]/12 bg-[#101114] px-4 py-3 text-sm text-[#F5F6F8] placeholder-[#969BA5]/50 outline-none transition-colors focus:border-[#4D7CFE]"
                  aria-invalid={Boolean(errors.subject)}
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#969BA5]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: undefined });
                  }}
                  placeholder="Tell me about your idea, timeline, or role..."
                  className="w-full resize-y rounded-xl border border-[#F5F6F8]/12 bg-[#101114] px-4 py-3 text-sm text-[#F5F6F8] placeholder-[#969BA5]/50 outline-none transition-colors focus:border-[#4D7CFE]"
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                )}
              </div>

              {/* Honest Submission Status Feedback */}
              {status.type === 'unconfigured' && (
                <div
                  role="status"
                  className="mt-5 rounded-xl border border-[#4D7CFE]/40 bg-[#4D7CFE]/10 p-4 text-xs leading-relaxed text-[#F5F6F8]"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#4D7CFE]" />
                    <div className="space-y-2.5">
                      <p>{status.message}</p>
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#4D7CFE] px-4 py-2 font-medium text-white transition-opacity hover:opacity-90"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Send via Email App</span>
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {status.type === 'error' && (
                <div
                  role="alert"
                  className="mt-5 rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-xs text-rose-200"
                >
                  {status.message}
                </div>
              )}

              {status.type === 'sent' && (
                <div
                  role="status"
                  className="mt-5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-xs text-emerald-200"
                >
                  {status.message}
                </div>
              )}

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status.type === 'submitting'}
                  className="inline-flex items-center gap-2 rounded-full bg-[#4D7CFE] px-7 py-3.5 text-sm font-medium text-white transition-all duration-200 hover:bg-[#3d6ceb] disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {status.type === 'submitting' ? 'Sending...' : 'Send Message'}
                  </span>
                </button>
                <span className="font-mono text-[11px] text-[#969BA5]">
                  Direct email: {PROFILE.contact.email}
                </span>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
