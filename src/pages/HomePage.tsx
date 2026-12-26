import { Fragment } from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  Download,
  FolderKanban,
  Instagram,
  Linkedin,
  Mail,
  MessageSquare,
  Phone,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { CardDeck } from '../components/CardDeck';
import { PageRoute } from '../components/Navbar';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenCollab: () => void;
  onDownloadCV: () => void;
  introReady?: boolean;
  skipEntrance?: boolean;
  initialCardPos?: number;
  onCardPosChange?: (pos: number) => void;
  hiddenCardId?: Exclude<PageRoute, 'home'> | null;
  hideAllCards?: boolean;
  heroRetracted?: boolean;
}

export function HomePage({
  onNavigate,
  onOpenCollab,
  onDownloadCV,
  introReady = true,
  skipEntrance = false,
  initialCardPos = 1,
  onCardPosChange,
  hiddenCardId = null,
  hideAllCards = false,
  heroRetracted = false,
}: HomePageProps) {
  const iconItems = [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      icon: Linkedin,
      href: PROFILE.contact.linkedin,
      external: true,
    },
    {
      id: 'instagram',
      label: 'Instagram',
      icon: Instagram,
      href: PROFILE.contact.instagram,
      external: true,
    },
    {
      id: 'email',
      label: `Email ${PROFILE.contact.email}`,
      icon: Mail,
      href: PROFILE.contact.emailHref,
      external: false,
    },
    {
      id: 'phone',
      label: `Call ${PROFILE.contact.phone}`,
      icon: Phone,
      href: PROFILE.contact.phoneHref,
      external: false,
    },
    {
      id: 'experience',
      label: 'Experience',
      icon: Briefcase,
      onClick: () => onNavigate('experience'),
    },
    {
      id: 'projects',
      label: 'Featured Projects',
      icon: FolderKanban,
      onClick: () => onNavigate('projects'),
    },
    {
      id: 'resume',
      label: 'Download Resume',
      icon: Download,
      onClick: onDownloadCV,
    },
    {
      id: 'collab',
      label: "Let's Collab",
      icon: MessageSquare,
      onClick: onOpenCollab,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="flex flex-col bg-white"
    >
      {/* First Viewport: Editorial Hero + Fanned Card Deck */}
      <div className="flex min-h-[calc(100vh-5rem)] flex-col justify-between overflow-hidden sm:min-h-[calc(100vh-7rem)] lg:min-h-[calc(100vh-8rem)]">
        {/* Centered Editorial Typography Stack */}
        <section
          className={`mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-5 pt-2 pb-2 text-center transition-all duration-350 ease-out sm:px-8 sm:pt-4 sm:pb-6 ${
            heroRetracted ? '-translate-y-16 opacity-0' : 'translate-y-0 opacity-100'
          }`}
        >
          {/* Bold Editorial Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-5xl font-display text-[2.45rem] font-medium leading-[1.08] tracking-[-0.032em] text-[#050505] min-[390px]:text-[2.65rem] sm:text-[2.65rem] md:text-[3.25rem] lg:text-[4.25rem] xl:text-[4.55rem]"
          >
            Turning Ideas Into
            <br className="hidden sm:inline" />{' '}
            Intelligent Digital Solutions.
          </motion.h1>

          {/* Clean 2-3 Line Muted Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-[360px] text-[16px] leading-[1.52] text-[#5F6570] min-[390px]:text-[16.5px] sm:mt-5 sm:max-w-[580px] sm:text-[18px] md:max-w-[620px] md:text-[19px] lg:max-w-[640px] lg:text-[19px]"
          >
            {PROFILE.hero.supportingHeadline}
          </motion.p>

          {/* Mobile 4 + 4 Symmetric Icon Grid (matches reference mobile layout) */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-col items-center gap-6 sm:hidden"
          >
            {[iconItems.slice(0, 4), iconItems.slice(4, 8)].map((row, rowIdx) => (
              <div key={rowIdx} className="flex items-center justify-center">
                {row.map((item, idx) => {
                  const Icon = item.icon;
                  const iconEl = (
                    <Icon
                      className="h-[23px] w-[23px] text-[#7D838E] transition-colors duration-200 group-hover:text-[#0A0B0E]"
                      strokeWidth={1.55}
                    />
                  );

                  return (
                    <Fragment key={item.id}>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.external ? '_blank' : undefined}
                          rel={item.external ? 'noopener noreferrer' : undefined}
                          aria-label={item.label}
                          title={item.label}
                          className="group inline-flex items-center justify-center px-5 py-0.5 transition-transform duration-200 hover:-translate-y-0.5"
                        >
                          {iconEl}
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={item.onClick}
                          aria-label={item.label}
                          title={item.label}
                          className="group inline-flex items-center justify-center px-5 py-0.5 transition-transform duration-200 hover:-translate-y-0.5"
                        >
                          {iconEl}
                        </button>
                      )}

                      {idx < row.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="h-5 w-[1px] shrink-0 bg-[#E3E6EC]"
                        />
                      )}
                    </Fragment>
                  );
                })}
              </div>
            ))}
          </motion.div>

          {/* Desktop & Tablet Single-Row Monochrome Social & Quick-Action Icon Strip */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="hidden w-full max-w-full flex-nowrap items-center justify-center sm:mt-9 sm:flex md:mt-10"
          >
            {iconItems.map((item, idx) => {
              const Icon = item.icon;
              const iconEl = (
                <Icon
                  className="h-[23px] w-[23px] text-[#7D838E] transition-colors duration-200 group-hover:text-[#0A0B0E] md:h-[24px] md:w-[24px] lg:h-[23px] lg:w-[23px]"
                  strokeWidth={1.55}
                />
              );

              return (
                <Fragment key={item.id}>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      aria-label={item.label}
                      title={item.label}
                      className="group inline-flex items-center justify-center px-4.5 py-0.5 transition-transform duration-200 hover:-translate-y-0.5 md:px-5 lg:px-5.5"
                    >
                      {iconEl}
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={item.onClick}
                      aria-label={item.label}
                      title={item.label}
                      className="group inline-flex items-center justify-center px-4.5 py-0.5 transition-transform duration-200 hover:-translate-y-0.5 md:px-5 lg:px-5.5"
                    >
                      {iconEl}
                    </button>
                  )}

                  {idx < iconItems.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="h-5 w-[1px] shrink-0 bg-[#E3E6EC]"
                    />
                  )}
                </Fragment>
              );
            })}
          </motion.div>
        </section>

        {/* Bottom Fanned Card Deck anchored at viewport bottom */}
        <CardDeck
          onSelectPage={onNavigate}
          introReady={introReady}
          skipEntrance={skipEntrance}
          initialPos={initialCardPos}
          onPosChange={onCardPosChange}
          hiddenCardId={hiddenCardId}
          hideAllCards={hideAllCards}
        />
      </div>

      {/* Curved Dark Slate Easter-Egg Strip (revealed below the fold on scroll) */}
      <div className="relative bg-white pt-0 lg:bg-[#E6EDF7] lg:pt-10">
        <div className="bg-[#161F2E] px-6 pt-7 pb-24 text-center text-white lg:rounded-t-[64px] lg:pt-8 lg:pb-24">
          <p className="font-display text-xs tracking-wide text-white/80 sm:text-sm">
            Still scrolling? Pick any card above to explore my work, experience, and skills.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
