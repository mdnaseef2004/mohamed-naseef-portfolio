import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import naseefLogo from '../assets/naseef-logo.png';
import { CardGeometricArt, DECK_CARDS } from './CardDeck';

export type PageRoute =
  | 'home'
  | 'about'
  | 'experience'
  | 'skills'
  | 'projects'
  | 'education'
  | 'certification';

export const NAV_PAGES: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certification', label: 'Certification' },
];

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onOpenCollab: () => void;
  onDownloadCV: () => void;
}

/** Bilingual Arabic/Latin signature monogram for Mohamed Naseef */
function BrandMonogram() {
  return (
    <img
      src={naseefLogo}
      alt="نَصِيف — Naseef"
      className="h-12 w-auto select-none object-contain sm:h-[68px] lg:h-[72px]"
      draggable={false}
    />
  );
}

export function Navbar({
  currentPage,
  onNavigate,
  onOpenCollab,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isHome = currentPage === 'home';

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <>
      <header
        className={`relative z-40 w-full ${
          isHome ? 'bg-white' : 'bg-[#FDFEFD]'
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1220px] items-center justify-between px-5 sm:h-28 sm:px-10 lg:h-32 lg:px-14">
          {/* Mobile & Portrait Tablet Left Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F2F4F7] text-[#0A0B0E] transition-colors hover:bg-[#E5E8EE] sm:h-12 sm:w-12 lg:hidden"
          >
            <svg
              width="18"
              height="14"
              viewBox="0 0 18 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <line x1="1" y1="2" x2="17" y2="2" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
              <line x1="1" y1="7" x2="13" y2="7" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
              <line x1="1" y1="12" x2="17" y2="12" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
            </svg>
          </button>

          {/* Brand Monogram (Left on desktop, Centered on mobile) */}
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            aria-label="Mohamed Naseef Home"
            className="relative z-20 transition-opacity duration-300 hover:opacity-80"
          >
            <BrandMonogram />
          </a>

          {/* Desktop Subpage Center Navigation with Mini-Card Peek & Double-Dot Active State */}
          {!isHome && (
            <nav
              aria-label="Primary"
              className="relative hidden items-center gap-3 lg:flex xl:gap-6"
            >
              {NAV_PAGES.map((item) => {
                const isActive = currentPage === item.id;
                const cardMeta = DECK_CARDS.find((c) => c.id === item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => handleNavClick(item.id)}
                    className="group relative flex h-10 items-center justify-center px-2 cursor-pointer"
                  >
                    {/* Mini stacked card peek hidden behind the header mask until hover */}
                    {cardMeta && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-2 left-1/2 z-0 h-11 w-11 -translate-x-1/2 translate-y-2 scale-50 opacity-0 transition-all duration-300 ease-out group-hover:-translate-y-6 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:-translate-y-6 group-focus-visible:scale-100 group-focus-visible:opacity-100"
                      >
                        <span className="absolute inset-0 translate-x-1 rotate-[5deg] rounded-[6px] bg-[#E2EAF4]" />
                        <span
                          style={{ backgroundColor: cardMeta.bg }}
                          className="absolute inset-0 flex items-center justify-center -rotate-[18deg] rounded-[6px] shadow-sm"
                        >
                          <CardGeometricArt
                            pattern={cardMeta.pattern}
                            customClassName="h-6 w-6"
                          />
                        </span>
                      </span>
                    )}

                    {/* Label mask layer */}
                    <span
                      className={`relative z-10 bg-[#FDFEFD] px-1.5 py-1 text-[15.5px] tracking-tight transition-all duration-200 xl:text-[17px] ${
                        isActive
                          ? 'font-medium text-[#001524]'
                          : 'font-light text-[#001524]/60 group-hover:text-[#001524] group-hover:underline group-hover:underline-offset-[6px] group-hover:decoration-1'
                      }`}
                    >
                      {item.label}
                    </span>

                    {/* Active double-dot indicator */}
                    {isActive && (
                      <motion.span
                        layoutId="subpage-active-dots"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute -bottom-1 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#BFBFBF]" />
                        <span className="h-1.5 w-1.5 rounded-full bg-[#BFBFBF] opacity-40" />
                      </motion.span>
                    )}
                  </button>
                );
              })}
            </nav>
          )}

          {/* Right CTA: Let's Collab + Black Circle with Electric Green Arrow */}
          <div className="relative z-20 flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenCollab}
              className="group inline-flex cursor-pointer items-center gap-3 text-sm font-medium text-[#0A0B0E] sm:gap-3.5 sm:text-base lg:text-[17px]"
              aria-label="Let's Collab — Open Contact Drawer"
            >
              <span className="hidden transition-colors group-hover:text-[#16A34A] lg:inline">
                Let&apos;s Collab
              </span>
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0A0B0E] text-[#2BFF06] transition-transform duration-300 ease-out group-hover:rotate-45 sm:h-12 sm:w-12 lg:h-[52px] lg:w-[52px]">
                <ArrowUpRight className="h-5 w-5 sm:h-5.5 sm:w-5.5 lg:h-6 lg:w-6" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-In Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-[70] flex bg-white/30 backdrop-blur-md lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-[78%] max-w-[320px] flex-col justify-center bg-white px-8 py-10 shadow-[8px_0_32px_rgba(10,11,14,0.06)]"
            >
              <nav aria-label="Mobile Navigation" className="flex w-full flex-col">
                {NAV_PAGES.map((item, idx) => {
                  const isActive = currentPage === item.id;
                  const isLast = idx === NAV_PAGES.length - 1;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      className={`w-full py-4.5 text-center font-display text-[19px] transition-colors ${
                        !isLast ? 'border-b border-[#F0F2F5]' : ''
                      } ${
                        isActive
                          ? 'font-semibold text-[#0A0B0E]'
                          : 'font-normal text-[#1D2129] hover:text-[#4D7CFE]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </nav>
            </motion.div>

            {/* Floating Close Button on Right Blurred Area */}
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="fixed top-6 right-5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F2F4F7] text-[#0A0B0E] shadow-xs transition-colors hover:bg-[#E5E8EE]"
            >
              <X className="h-4.5 w-4.5" strokeWidth={1.8} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
