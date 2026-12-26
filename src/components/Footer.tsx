import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-[#101114] py-12 sm:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-8 border-b border-[#F5F6F8]/10 pb-10 md:flex-row md:items-center">
          <div>
            <p className="font-display text-xl font-bold tracking-tight text-[#F5F6F8]">
              {PROFILE.fullName.toUpperCase()}
            </p>
            <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#969BA5]">
              {PROFILE.footer.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            {/* Quick Links */}
            <nav aria-label="Footer Quick Links" className="flex flex-wrap items-center gap-4 text-xs font-medium text-[#969BA5]">
              {quickLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="transition-colors hover:text-[#F5F6F8]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <span className="hidden h-4 w-[1px] bg-[#F5F6F8]/15 sm:inline-block" />

            {/* Social Links */}
            <div className="flex items-center gap-4 text-xs font-medium text-[#969BA5]">
              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#4D7CFE]"
              >
                LinkedIn
              </a>
              {PROFILE.contact.githubUrl ? (
                <a
                  href={PROFILE.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#4D7CFE]"
                >
                  GitHub
                </a>
              ) : (
                <span
                  title="GitHub URL placeholder — update in src/data/profile.ts"
                  className="cursor-default text-[#969BA5]/60"
                >
                  GitHub
                </span>
              )}
              <a
                href={PROFILE.contact.emailHref}
                className="transition-colors hover:text-[#4D7CFE]"
              >
                Email
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-xs text-[#969BA5]">{PROFILE.footer.copyright}</p>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 rounded-full border border-[#F5F6F8]/12 bg-[#151A24] px-4 py-2 text-xs font-medium text-[#F5F6F8] transition-colors hover:border-[#4D7CFE]"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5 text-[#4D7CFE] transition-transform duration-200 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
