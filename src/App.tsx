import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, Info, X } from 'lucide-react';
import { Preloader } from './components/Preloader';
import { NAV_PAGES, Navbar, PageRoute } from './components/Navbar';
import { ResumeDock } from './components/ResumeDock';
import { CollabDrawer } from './components/CollabDrawer';
import { DECK_CARDS } from './components/CardDeck';
import { AboutPage } from './components/AboutPage';
import { ExperiencePage } from './components/ExperiencePage';
import { SkillsPage } from './components/SkillsPage';
import { ProjectsPage } from './components/ProjectsPage';
import { EducationPage } from './components/EducationPage';
import { CertificationPage } from './components/CertificationPage';
import {
  CardTransition,
  TransitionRequest,
  measureVisibleCards,
} from './components/CardTransition';
import { HomePage } from './pages/HomePage';
import { handleResumeDownload } from './utils/resume';

function getPageFromHash(): PageRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  const valid = NAV_PAGES.some((p) => p.id === hash);
  return valid ? (hash as PageRoute) : 'home';
}

export function App() {
  const shouldReduceMotion = useReducedMotion();
  const [currentPage, setCurrentPage] = useState<PageRoute>(getPageFromHash);
  const [collabOpen, setCollabOpen] = useState(false);
  const [cvToast, setCvToast] = useState<string | null>(null);
  const [introReady, setIntroReady] = useState(false);
  const [hasNavigated, setHasNavigated] = useState(false);
  const [transitionReq, setTransitionReq] = useState<TransitionRequest | null>(null);

  const lastCardPosRef = useRef(1);
  const transitionIdRef = useRef(0);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(getPageFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const commitRoute = useCallback((page: PageRoute) => {
    setHasNavigated(true);
    setCurrentPage(page);
    const targetHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const navigateTo = useCallback(
    (page: PageRoute) => {
      if (page === currentPage || transitionReq) return;

      const nextId = ++transitionIdRef.current;

      if (shouldReduceMotion) {
        const fallbackCard =
          DECK_CARDS.find((c) => c.id === (page === 'home' ? currentPage : page)) ??
          DECK_CARDS[0];
        setTransitionReq({
          id: nextId,
          kind: 'reduced',
          fromPage: currentPage,
          toPage: page,
          selectedCard: fallbackCard,
          snapshots: [],
        });
        return;
      }

      if (currentPage === 'home' && page !== 'home') {
        const selectedCard = DECK_CARDS.find((c) => c.id === page) ?? DECK_CARDS[0];
        const cardIndex = DECK_CARDS.findIndex((c) => c.id === page);
        if (cardIndex >= 0) lastCardPosRef.current = cardIndex;
        const snapshots = measureVisibleCards();

        setTransitionReq({
          id: nextId,
          kind: 'forward',
          fromPage: 'home',
          toPage: page,
          selectedCard,
          snapshots,
        });
        return;
      }

      if (currentPage !== 'home' && page === 'home') {
        const selectedCard =
          DECK_CARDS.find((c) => c.id === currentPage) ?? DECK_CARDS[0];
        setTransitionReq({
          id: nextId,
          kind: 'reverse',
          fromPage: currentPage,
          toPage: 'home',
          selectedCard,
          snapshots: [],
        });
        return;
      }

      // Subpage -> Subpage
      const selectedCard = DECK_CARDS.find((c) => c.id === page) ?? DECK_CARDS[0];
      const cardIndex = DECK_CARDS.findIndex((c) => c.id === page);
      if (cardIndex >= 0) lastCardPosRef.current = cardIndex;

      setTransitionReq({
        id: nextId,
        kind: 'subpage',
        fromPage: currentPage,
        toPage: page,
        selectedCard,
        snapshots: [],
      });
    },
    [currentPage, transitionReq, shouldReduceMotion]
  );

  const handlePreloaderReveal = useCallback(() => {
    setIntroReady(true);
  }, []);

  const handleTransitionDone = useCallback(() => {
    setTransitionReq(null);
  }, []);

  const onDownloadCV = useCallback(async () => {
    const result = await handleResumeDownload();
    if (!result.available && result.message) {
      setCvToast(result.message);
      window.setTimeout(() => {
        setCvToast((prev) => (prev === result.message ? null : prev));
      }, 5500);
    }
  }, []);

  const isForwardFromHome =
    transitionReq?.kind === 'forward' && currentPage === 'home';
  const isReverseToHome =
    transitionReq?.kind === 'reverse' && currentPage === 'home';

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#0A0B0E]">
        <Preloader onReveal={handlePreloaderReveal} />

        <Navbar
          currentPage={currentPage}
          onNavigate={navigateTo}
          onOpenCollab={() => setCollabOpen(true)}
          onDownloadCV={onDownloadCV}
        />

        <main>
          {currentPage === 'home' ? (
            <HomePage
              key="home"
              onNavigate={navigateTo}
              onOpenCollab={() => setCollabOpen(true)}
              onDownloadCV={onDownloadCV}
              introReady={introReady}
              skipEntrance={hasNavigated}
              initialCardPos={lastCardPosRef.current}
              onCardPosChange={(pos) => {
                lastCardPosRef.current = pos;
              }}
              hideAllCards={isForwardFromHome}
              hiddenCardId={isReverseToHome ? transitionReq.selectedCard.id : null}
              heroRetracted={isForwardFromHome}
            />
          ) : currentPage === 'about' ? (
            <AboutPage key="about" />
          ) : currentPage === 'experience' ? (
            <ExperiencePage key="experience" />
          ) : currentPage === 'skills' ? (
            <SkillsPage key="skills" />
          ) : currentPage === 'projects' ? (
            <ProjectsPage key="projects" />
          ) : currentPage === 'education' ? (
            <EducationPage key="education" />
          ) : currentPage === 'certification' ? (
            <CertificationPage key="certification" />
          ) : (
            <motion.section
              key={currentPage}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto flex min-h-[calc(100vh-10rem)] max-w-4xl flex-col items-center justify-center px-6 py-20 text-center"
            >
              <span className="rounded-full border border-[#E5E8EE] bg-[#F8F9FB] px-3.5 py-1 font-mono text-xs uppercase tracking-[0.2em] text-[#4D7CFE]">
                Next Step
              </span>
              <h1 className="mt-4 font-display text-3xl font-bold capitalize tracking-tight text-[#0A0B0E] sm:text-5xl">
                {currentPage} Page
              </h1>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#6E7480] sm:text-base">
                We are building each page one by one. Tell me when you&apos;re
                happy with Page 1 (Home &amp; Card Deck), and we&apos;ll craft
                the {currentPage} page next!
              </p>
              <button
                type="button"
                onClick={() => navigateTo('home')}
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#0A0B0E] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#4D7CFE]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Home</span>
              </button>
            </motion.section>
          )}
        </main>

        {/* Card Opening & Page Transition Choreography Overlay */}
        <CardTransition
          request={transitionReq}
          onCommitRoute={commitRoute}
          onDone={handleTransitionDone}
        />

        {/* Persistent Bottom Resume Dock */}
        <ResumeDock onDownloadCV={onDownloadCV} hidden={Boolean(transitionReq)} />

        {/* Slide-Over Contact Drawer */}
        <CollabDrawer open={collabOpen} onClose={() => setCollabOpen(false)} />

        {/* Notice if /public/Mohamed_Naseef_CV.pdf isn't added yet */}
        <AnimatePresence>
          {cvToast && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="fixed right-5 bottom-24 z-[85] max-w-sm rounded-2xl border border-[#E5E8EE] bg-[#0A0B0E] p-4 text-white shadow-2xl"
              role="status"
            >
              <div className="flex items-start gap-3">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#4D7CFE]" />
                <p className="text-xs leading-relaxed text-white/90">{cvToast}</p>
                <button
                  type="button"
                  onClick={() => setCvToast(null)}
                  aria-label="Dismiss notice"
                  className="text-white/60 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default App;
