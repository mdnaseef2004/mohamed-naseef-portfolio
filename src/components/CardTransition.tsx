import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { PageRoute } from './Navbar';
import { CardGeometricArt, DECK_CARDS, DeckCard } from './CardDeck';

export interface ClonedCardSnapshot {
  card: DeckCard;
  left: number;
  top: number;
  width: number;
  height: number;
  rotate: number;
  zIndex: number;
}

export interface TransitionRequest {
  id: number;
  kind: 'forward' | 'reverse' | 'subpage' | 'reduced';
  fromPage: PageRoute;
  toPage: PageRoute;
  selectedCard: DeckCard;
  snapshots: ClonedCardSnapshot[];
}

interface CardTransitionProps {
  request: TransitionRequest | null;
  onCommitRoute: (page: PageRoute) => void;
  onDone: () => void;
}

/** Measures all currently visible card elements on Home by center + unrotated dimensions */
export function measureVisibleCards(): ClonedCardSnapshot[] {
  const buttons = Array.from(
    document.querySelectorAll<HTMLButtonElement>('[data-card-id]')
  ).filter((el) => {
    if (el.offsetParent === null || el.offsetWidth <= 0) return false;
    const style = window.getComputedStyle(el);
    return style.visibility !== 'hidden' && Number(style.opacity) > 0.05;
  });

  return buttons
    .map((el) => {
      const id = el.dataset.cardId as Exclude<PageRoute, 'home'>;
      const card = DECK_CARDS.find((c) => c.id === id);
      if (!card) return null;

      const rect = el.getBoundingClientRect();
      const width = el.offsetWidth;
      const height = el.offsetHeight;
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const rotate = Number(el.dataset.cardRotate || card.rotateDeg || 0);
      const zIndex = Number(window.getComputedStyle(el).zIndex) || card.zIndex;

      return {
        card,
        left: cx - width / 2,
        top: cy - height / 2,
        width,
        height,
        rotate,
        zIndex,
      };
    })
    .filter((item): item is ClonedCardSnapshot => item !== null);
}

type Stage =
  | 'initial'
  | 'gather'
  | 'rise'
  | 'flood'
  | 'tilt'
  | 'dissolve'
  | 'reveal'
  | 'cover'
  | 'flyback'
  | 'veil-in'
  | 'veil-out';

export function CardTransition({
  request,
  onCommitRoute,
  onDone,
}: CardTransitionProps) {
  const [stage, setStage] = useState<Stage>('initial');
  const [flyTarget, setFlyTarget] = useState<ClonedCardSnapshot | null>(null);

  useEffect(() => {
    if (!request) {
      setStage('initial');
      setFlyTarget(null);
      return;
    }

    const timers: number[] = [];
    const schedule = (ms: number, fn: () => void) => {
      timers.push(window.setTimeout(fn, ms));
    };

    if (request.kind === 'reduced') {
      setStage('veil-in');
      schedule(120, () => {
        onCommitRoute(request.toPage);
        setStage('veil-out');
      });
      schedule(260, onDone);
      return () => timers.forEach(window.clearTimeout);
    }

    if (request.kind === 'forward') {
      setStage('initial');
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setStage('gather');
        });
      });
      schedule(320, () => setStage('rise'));
      schedule(640, () => setStage('flood'));
      schedule(940, () => {
        onCommitRoute(request.toPage);
        setStage('tilt');
      });
      schedule(1260, () => setStage('dissolve'));
      schedule(1500, () => setStage('reveal'));
      schedule(1820, onDone);
      return () => timers.forEach(window.clearTimeout);
    }

    if (request.kind === 'subpage') {
      setStage('cover');
      schedule(240, () => {
        onCommitRoute(request.toPage);
        setStage('tilt');
      });
      schedule(580, () => setStage('dissolve'));
      schedule(780, () => setStage('reveal'));
      schedule(1060, onDone);
      return () => timers.forEach(window.clearTimeout);
    }

    // Reverse: Subpage -> Home
    setStage('cover');
    schedule(250, () => {
      onCommitRoute('home');
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const all = measureVisibleCards();
          const match = all.find((s) => s.card.id === request.selectedCard.id) || null;
          setFlyTarget(match);
          setStage('flyback');
        });
      });
    });
    schedule(820, onDone);

    return () => timers.forEach(window.clearTimeout);
  }, [request, onCommitRoute, onDone]);

  if (!request) return null;

  if (request.kind === 'reduced') {
    return (
      <div
        className="fixed inset-0 z-[95] bg-[#FDFEFD] transition-opacity duration-120"
        style={{ opacity: stage === 'veil-in' ? 1 : 0 }}
        aria-hidden="true"
      />
    );
  }

  const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800;

  const isDesktop = vw >= 1024;
  const defaultWidth = isDesktop ? Math.min(276, Math.max(204, vw * 0.17)) : Math.min(310, Math.max(214, vw * 0.56));
  const defaultHeight = isDesktop ? defaultWidth * 1.35 : defaultWidth * 1.33;

  const selectedSnap =
    request.snapshots.find((s) => s.card.id === request.selectedCard.id) || {
      card: request.selectedCard,
      left: vw / 2 - defaultWidth / 2,
      top: vh * 0.24,
      width: defaultWidth,
      height: defaultHeight,
      rotate: 0,
      zIndex: 50,
    };

  const centerLeft = vw / 2 - selectedSnap.width / 2;
  const gatherTop = Math.min(vh - selectedSnap.height * 0.85, vh * 0.58);
  const riseTop = Math.max(72, vh * 0.22);

  const isOnFlood =
    stage === 'flood' || stage === 'tilt' || stage === 'dissolve' || stage === 'reveal';
  const isDissolving = stage === 'dissolve' || stage === 'reveal';

  const floodOpacity =
    stage === 'flood' || stage === 'tilt' || stage === 'cover' ? 1 : 0;
  const overlayOpacity = stage === 'reveal' ? 0 : 1;

  // Render Forward (multi-card gather -> rise -> flood -> 15deg tilt -> dissolve)
  if (request.kind === 'forward') {
    return (
      <div
        className="fixed inset-0 z-[95] overflow-hidden"
        style={{
          opacity: overlayOpacity,
          transition: 'opacity 320ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        aria-hidden="true"
      >
        {/* Full-screen accent color flood -> morphs to #FFFFFF on dissolve */}
        <div
          className="absolute inset-0"
          style={{
            backgroundColor: isDissolving ? '#FFFFFF' : request.selectedCard.bg,
            opacity: isDissolving ? 1 : floodOpacity,
            transition:
              'opacity 280ms linear, background-color 280ms cubic-bezier(0.45, 0, 0.55, 1)',
          }}
        />

        {request.snapshots.map((snap) => {
          const isSelected = snap.card.id === request.selectedCard.id;

          let left = snap.left;
          let top = snap.top;
          let rotate = snap.rotate;
          let opacity = 1;
          let scale = 1;

          if (stage === 'gather') {
            left = centerLeft;
            top = gatherTop;
            rotate = 0;
          } else if (stage === 'rise') {
            left = centerLeft;
            top = riseTop;
            rotate = 0;
          } else if (stage === 'flood') {
            left = centerLeft;
            top = riseTop;
            rotate = 0;
            opacity = isSelected ? 1 : 0;
          } else if (stage === 'tilt' || stage === 'dissolve' || stage === 'reveal') {
            left = centerLeft + (isDesktop ? 42 : 12);
            top = riseTop - (isDesktop ? 24 : 10);
            rotate = 15;
            opacity = isSelected ? 1 : 0;
          }

          const transitionTiming =
            stage === 'gather'
              ? 'transform 420ms cubic-bezier(0.34, 1.4, 0.64, 1), left 420ms cubic-bezier(0.34, 1.4, 0.64, 1), top 420ms cubic-bezier(0.34, 1.4, 0.64, 1)'
              : stage === 'rise'
              ? 'top 380ms cubic-bezier(0.68, -0.55, 0.32, 1.45), left 380ms cubic-bezier(0.68, -0.55, 0.32, 1.45)'
              : stage === 'tilt'
              ? 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1), left 420ms cubic-bezier(0.22, 1, 0.36, 1), top 420ms cubic-bezier(0.22, 1, 0.36, 1)'
              : 'opacity 260ms ease-out';

          const cardBg =
            isSelected && isDissolving
              ? '#FFFFFF'
              : isSelected && isOnFlood
              ? '#FDFEFD'
              : snap.card.bg;

          return (
            <div
              key={snap.card.id}
              style={{
                position: 'absolute',
                left,
                top,
                width: snap.width,
                height: snap.height,
                zIndex: isSelected ? 200 : snap.zIndex,
                opacity,
                transform: `rotate(${rotate}deg) scale(${scale})`,
                transformOrigin: 'center center',
                backgroundColor: cardBg,
                transition: `${transitionTiming}, background-color 280ms ease`,
              }}
              className="flex flex-col justify-between rounded-[24px] p-5 shadow-[0_20px_50px_rgba(10,11,14,0.16)] sm:p-6"
            >
              <div
                style={{
                  opacity: isSelected && isDissolving ? 0 : 1,
                  transition: 'opacity 240ms ease',
                  color: isSelected && isOnFlood ? '#0A0B0E' : '#FFFFFF',
                }}
                className="flex h-full flex-col justify-between"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="font-display text-lg font-medium tracking-tight sm:text-[1.25rem]">
                    {snap.card.label}
                  </span>
                  <span className="font-display text-lg font-medium opacity-90 sm:text-[1.25rem]">
                    {snap.card.index}
                  </span>
                </div>

                <div className="my-auto flex items-center justify-center">
                  <CardGeometricArt
                    pattern={snap.card.pattern}
                    fillColor={isSelected && isOnFlood ? request.selectedCard.bg : 'white'}
                    customClassName="h-32 w-36 sm:h-36 sm:w-40"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  // Render Reverse (Subpage -> Home fly-back) or Subpage -> Subpage
  const isReverse = request.kind === 'reverse';
  const showFlyTarget = isReverse && stage === 'flyback' && flyTarget;

  return (
    <div
      className="fixed inset-0 z-[95] overflow-hidden"
      style={{
        opacity: overlayOpacity,
        transition: 'opacity 280ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: isDissolving ? '#FFFFFF' : request.selectedCard.bg,
          opacity:
            stage === 'flyback'
              ? 0
              : isDissolving
              ? 1
              : stage === 'cover' || stage === 'tilt'
              ? 1
              : 0,
          transition:
            'opacity 280ms ease-out, background-color 240ms cubic-bezier(0.45, 0, 0.55, 1)',
        }}
      />

      <motion.div
        initial={
          isReverse
            ? {
                left: isDesktop ? vw * 0.1 : centerLeft,
                top: isDesktop ? 40 : vh + 40,
                width: defaultWidth,
                height: defaultHeight,
                rotate: isDesktop ? -18 : -8,
                scale: isDesktop ? 0.25 : 0.92,
              }
            : {
                left: centerLeft,
                top: vh + 40,
                width: defaultWidth,
                height: defaultHeight,
                rotate: -8,
                scale: 0.92,
              }
        }
        animate={
          showFlyTarget
            ? {
                left: flyTarget.left,
                top: flyTarget.top,
                width: flyTarget.width,
                height: flyTarget.height,
                rotate: flyTarget.rotate,
                scale: 1,
              }
            : stage === 'tilt' || stage === 'dissolve' || stage === 'reveal'
            ? {
                left: centerLeft + (isDesktop ? 42 : 12),
                top: riseTop - (isDesktop ? 24 : 10),
                width: defaultWidth,
                height: defaultHeight,
                rotate: 15,
                scale: 1,
              }
            : {
                left: centerLeft,
                top: riseTop,
                width: defaultWidth,
                height: defaultHeight,
                rotate: 0,
                scale: 1,
              }
        }
        transition={
          showFlyTarget
            ? { type: 'spring', duration: 0.52, bounce: 0.2 }
            : { duration: 0.28, ease: [0, 0, 0.58, 1] }
        }
        style={{
          position: 'absolute',
          backgroundColor: isDissolving
            ? '#FFFFFF'
            : isReverse
            ? request.selectedCard.bg
            : '#FDFEFD',
          transition: 'background-color 240ms ease',
        }}
        className="flex flex-col justify-between rounded-[24px] p-5 shadow-[0_20px_50px_rgba(10,11,14,0.16)] sm:p-6"
      >
        <div
          style={{
            opacity: isDissolving ? 0 : 1,
            transition: 'opacity 220ms ease',
            color: isReverse ? '#FFFFFF' : '#0A0B0E',
          }}
          className="flex h-full flex-col justify-between"
        >
          <div className="flex items-start justify-between gap-2">
            <span className="font-display text-lg font-medium tracking-tight sm:text-[1.25rem]">
              {request.selectedCard.label}
            </span>
            <span className="font-display text-lg font-medium opacity-90 sm:text-[1.25rem]">
              {request.selectedCard.index}
            </span>
          </div>

          <div className="my-auto flex items-center justify-center">
            <CardGeometricArt
              pattern={request.selectedCard.pattern}
              fillColor={isReverse ? 'white' : request.selectedCard.bg}
              customClassName="h-32 w-36 sm:h-36 sm:w-40"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
