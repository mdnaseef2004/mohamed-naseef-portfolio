import { CSSProperties, KeyboardEvent, PointerEvent, useEffect, useRef, useState } from 'react';
import { PageRoute } from './Navbar';

interface CardDeckProps {
  onSelectPage: (page: PageRoute) => void;
  introReady?: boolean;
  skipEntrance?: boolean;
  initialPos?: number;
  onPosChange?: (pos: number) => void;
  hiddenCardId?: Exclude<PageRoute, 'home'> | null;
  hideAllCards?: boolean;
}

export interface DeckCard {
  id: Exclude<PageRoute, 'home'>;
  index: string;
  label: string;
  bg: string;
  tilt: string;
  rotateDeg: number;
  zIndex: number;
  offsetY: string;
  enterDelayMs: number;
  pattern:
    | 'about'
    | 'experience'
    | 'skills'
    | 'projects'
    | 'education'
    | 'certification';
}

export const DECK_CARDS: DeckCard[] = [
  {
    id: 'about',
    index: '01',
    label: 'About',
    bg: '#4D7CFE',
    tilt: '-rotate-[10deg]',
    rotateDeg: -10,
    zIndex: 10,
    offsetY: 'translate-y-12',
    enterDelayMs: 240,
    pattern: 'about',
  },
  {
    id: 'experience',
    index: '02',
    label: 'Experience',
    bg: '#CF6C6E',
    tilt: '-rotate-[6deg]',
    rotateDeg: -6,
    zIndex: 20,
    offsetY: 'translate-y-5',
    enterDelayMs: 280,
    pattern: 'experience',
  },
  {
    id: 'skills',
    index: '03',
    label: 'Skills',
    bg: '#BF7FF2',
    tilt: '-rotate-[2deg]',
    rotateDeg: -2,
    zIndex: 30,
    offsetY: 'translate-y-0',
    enterDelayMs: 420,
    pattern: 'skills',
  },
  {
    id: 'projects',
    index: '04',
    label: 'Projects',
    bg: '#6CDE7D',
    tilt: 'rotate-[2deg]',
    rotateDeg: 2,
    zIndex: 30,
    offsetY: 'translate-y-0',
    enterDelayMs: 450,
    pattern: 'projects',
  },
  {
    id: 'education',
    index: '05',
    label: 'Education',
    bg: '#ECB744',
    tilt: 'rotate-[6deg]',
    rotateDeg: 6,
    zIndex: 20,
    offsetY: 'translate-y-5',
    enterDelayMs: 360,
    pattern: 'education',
  },
  {
    id: 'certification',
    index: '06',
    label: 'Certification',
    bg: '#2BC0B4',
    tilt: 'rotate-[10deg]',
    rotateDeg: 10,
    zIndex: 10,
    offsetY: 'translate-y-12',
    enterDelayMs: 310,
    pattern: 'certification',
  },
];

export function CardGeometricArt({
  pattern,
  mobile = false,
  fillColor = 'white',
  customClassName,
}: {
  pattern: DeckCard['pattern'];
  mobile?: boolean;
  fillColor?: string;
  customClassName?: string;
}) {
  const sizeClass =
    customClassName ||
    (mobile
      ? 'h-32 w-36 sm:h-44 sm:w-48 md:h-48 md:w-52'
      : 'h-32 w-36 xl:h-36 xl:w-40 2xl:h-40 2xl:w-44');
  switch (pattern) {
    case 'about':
      return (
        <svg viewBox="0 0 160 140" className={sizeClass} fill="none" aria-hidden="true">
          <rect x="20" y="14" width="48" height="48" rx="4" fill={fillColor} fillOpacity="0.22" />
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => (
              <circle
                key={`tr-${r}-${c}`}
                cx={88 + c * 16}
                cy={22 + r * 16}
                r="5.2"
                fill={fillColor}
                fillOpacity="0.82"
              />
            ))
          )}
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => (
              <circle
                key={`bl-${r}-${c}`}
                cx={28 + c * 16}
                cy={82 + r * 16}
                r="5.2"
                fill={fillColor}
                fillOpacity="0.82"
              />
            ))
          )}
          <rect x="82" y="72" width="48" height="48" rx="4" fill={fillColor} fillOpacity="0.22" />
        </svg>
      );
    case 'experience':
      return (
        <svg viewBox="0 0 160 140" className={sizeClass} fill="none" aria-hidden="true">
          <path d="M24 22L80 76L136 22H24Z" fill={fillColor} fillOpacity="0.22" />
          <path d="M24 118L80 64L136 118H24Z" fill={fillColor} fillOpacity="0.22" />
          {[
            [42, 22], [61, 22], [80, 22], [99, 22], [118, 22],
            [54, 39], [80, 39], [106, 39],
            [68, 56], [92, 56],
            [80, 72],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="5.2" fill={fillColor} fillOpacity="0.86" />
          ))}
        </svg>
      );
    case 'skills':
      return (
        <svg viewBox="0 0 160 140" className={sizeClass} fill="none" aria-hidden="true">
          <rect x="22" y="14" width="16" height="108" rx="2" fill={fillColor} fillOpacity="0.22" />
          <rect x="72" y="14" width="16" height="108" rx="2" fill={fillColor} fillOpacity="0.22" />
          <rect x="122" y="14" width="16" height="108" rx="2" fill={fillColor} fillOpacity="0.22" />
          {[0, 1, 2, 3, 4].map((row) => (
            <g key={row}>
              <circle cx="54" cy={24 + row * 20} r="5" fill={fillColor} fillOpacity="0.84" />
              <circle cx="104" cy={24 + row * 20} r="5" fill={fillColor} fillOpacity="0.84" />
            </g>
          ))}
        </svg>
      );
    case 'projects':
      return (
        <svg viewBox="0 0 160 140" className={sizeClass} fill="none" aria-hidden="true">
          <path d="M22 68L92 18V118L22 68Z" fill={fillColor} fillOpacity="0.24" />
          {[
            [74, 26],
            [74, 46], [94, 46],
            [74, 66], [94, 66], [114, 66],
            [74, 86], [94, 86],
            [74, 106],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="5.2" fill={fillColor} fillOpacity="0.88" />
          ))}
        </svg>
      );
    case 'education':
      return (
        <svg viewBox="0 0 160 140" className={sizeClass} fill="none" aria-hidden="true">
          <circle cx="80" cy="68" r="32" fill={fillColor} fillOpacity="0.24" />
          {[0, 1, 2, 3, 4].map((r) =>
            [0, 1, 2, 3, 4].map((c) => {
              const dist = Math.hypot(r - 2, c - 2);
              if (dist < 1.3) return null;
              return (
                <circle
                  key={`ed-${r}-${c}`}
                  cx={34 + c * 23}
                  cy={22 + r * 23}
                  r="5"
                  fill={fillColor}
                  fillOpacity="0.84"
                />
              );
            })
          )}
        </svg>
      );
    case 'certification':
      return (
        <svg viewBox="0 0 160 140" className={sizeClass} fill="none" aria-hidden="true">
          <polygon
            points="80,14 128,42 128,84 80,112 32,84 32,42"
            fill={fillColor}
            fillOpacity="0.22"
          />
          <path
            d="M62 104L50 128L80 116L110 128L98 104"
            fill={fillColor}
            fillOpacity="0.24"
          />
          {[
            [80, 26],
            [62, 42], [98, 42],
            [44, 60], [80, 60], [116, 60],
            [62, 78], [98, 78],
            [80, 94],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="5.2" fill={fillColor} fillOpacity="0.88" />
          ))}
        </svg>
      );
  }
}

function getCyclicOffset(index: number, pos: number, total: number): number {
  let d = (((index - pos) % total) + total) % total;
  if (d > total / 2) d -= total;
  return d;
}

/** Evaluates ease-out deceleration matching cubic-bezier(0, 0, 0.58, 1) */
function easeOutCurve(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - clamped, 2.25);
}

export function CardDeck({
  onSelectPage,
  introReady = true,
  skipEntrance = false,
  initialPos = 1,
  onPosChange,
  hiddenCardId = null,
  hideAllCards = false,
}: CardDeckProps) {
  const totalCards = DECK_CARDS.length;
  const [mobilePos, setMobilePos] = useState(initialPos);
  const posRef = useRef(initialPos);
  const animFrameRef = useRef<number | null>(null);
  const cardButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const dragRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    startY: number;
    startPos: number;
    axis: 'x' | 'y' | null;
    samples: Array<[number, number]>;
    moved: boolean;
  }>({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    startPos: initialPos,
    axis: null,
    samples: [],
    moved: false,
  });

  const stopAnimation = () => {
    if (animFrameRef.current !== null) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
  };

  useEffect(() => stopAnimation, []);

  const updatePos = (next: number) => {
    posRef.current = next;
    setMobilePos(next);
    onPosChange?.(next);
  };

  const animateTo = (target: number) => {
    stopAnimation();
    const from = posRef.current;
    const dist = Math.min(3, Math.abs(target - from));
    const duration = 300 + 80 * dist; // 300ms..540ms matching reference
    const startTime = performance.now();

    const step = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = easeOutCurve(progress);
      updatePos(from + (target - from) * eased);

      if (progress < 1) {
        animFrameRef.current = requestAnimationFrame(step);
      } else {
        const normalized = ((Math.round(target) % totalCards) + totalCards) % totalCards;
        updatePos(normalized);
        animFrameRef.current = null;
      }
    };
    animFrameRef.current = requestAnimationFrame(step);
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    stopAnimation();
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      startPos: posRef.current,
      axis: null,
      samples: [[e.timeStamp, posRef.current]],
      moved: false,
    };
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;

    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;

    // 8px axis lock: yield immediately to vertical scroll if user drags vertically
    if (drag.axis === null) {
      if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
        drag.axis = 'x';
        drag.moved = true;
        e.currentTarget.setPointerCapture(e.pointerId);
      } else if (Math.abs(dy) > 8) {
        drag.axis = 'y';
        drag.active = false;
        return;
      }
    }

    if (drag.axis === 'x') {
      const stepPx = window.innerWidth >= 640 ? 260 : 190;
      const nextPos = drag.startPos - dx / stepPx;
      updatePos(nextPos);
      drag.samples.push([e.timeStamp, nextPos]);
      if (drag.samples.length > 6) {
        drag.samples.shift();
      }
    }
  };

  const handlePointerEnd = (e: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;
    drag.active = false;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (drag.axis === 'x' && drag.moved) {
      // 100ms velocity projection clamped to ±0.5 cards
      let vel = 0;
      if (drag.samples.length >= 2) {
        const [t0, p0] = drag.samples[0];
        const [t1, p1] = drag.samples[drag.samples.length - 1];
        const dt = t1 - t0;
        if (dt > 8) vel = (p1 - p0) / dt;
      }
      const projected = posRef.current + Math.max(-0.5, Math.min(0.5, 100 * vel));
      animateTo(Math.round(projected));
    }
  };

  const handleMobileCardClick = (index: number, pageId: Exclude<PageRoute, 'home'>) => {
    if (dragRef.current.moved) return;
    const offset = getCyclicOffset(index, posRef.current, totalCards);
    if (Math.abs(offset) < 0.35) {
      onSelectPage(pageId);
    } else {
      animateTo(Math.round(posRef.current + offset));
    }
  };

  const handleCarouselKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    const step = e.key === 'ArrowRight' ? 1 : -1;
    const next = Math.round(posRef.current) + step;
    animateTo(next);
    const wrapped = ((next % totalCards) + totalCards) % totalCards;
    cardButtonRefs.current[wrapped]?.focus({ preventScroll: true });
  };

  return (
    <div className="relative z-10 mt-2 w-full pt-2 sm:mt-2 sm:pt-4 lg:mt-4 lg:pt-10">
      {/* Mobile & Portrait Tablet (< 1024px): Continuous infinite-loop 3-card-visible asymmetric arc carousel */}
      <div
        className="relative h-[320px] w-full touch-pan-y select-none overflow-clip min-[390px]:h-[336px] sm:h-[470px] md:h-[510px] lg:hidden"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onKeyDown={handleCarouselKeyDown}
      >
        <div className="relative mx-auto flex h-full w-full items-end justify-center">
          {DECK_CARDS.map((card, i) => {
            const offset = getCyclicOffset(i, mobilePos, totalCards);
            const absOffset = Math.abs(offset);
            const isLeft = offset < 0;

            // Asymmetric left/right parabolic drop & tilt matching reference carousel
            const txPct = isLeft ? offset * 91 : offset * 95;
            const dyMax = isLeft ? 40 : 35;
            const yOffset = dyMax * absOffset * absOffset;
            const rotate = isLeft ? offset * 20.5 : offset * 15;
            const zIndex = absOffset < 0.5 ? 100 : Math.round(50 + 10 * offset);
            const opacity =
              absOffset <= 1.7
                ? 1
                : Math.max(0, (totalCards / 2 - absOffset) / (totalCards / 2 - 1.7));

            const isCardHidden = hideAllCards || hiddenCardId === card.id;

            return (
              <button
                key={card.id}
                ref={(el) => {
                  cardButtonRefs.current[i] = el;
                }}
                type="button"
                data-card-id={card.id}
                data-card-rotate={rotate.toFixed(2)}
                onClick={() => handleMobileCardClick(i, card.id)}
                aria-label={
                  absOffset < 0.35
                    ? `Open ${card.label}`
                    : `Focus ${card.label} card`
                }
                style={{
                  backgroundColor: card.bg,
                  zIndex,
                  opacity: isCardHidden ? 0 : opacity,
                  visibility: isCardHidden ? 'hidden' : 'visible',
                  pointerEvents: absOffset <= 1.35 && !isCardHidden ? 'auto' : 'none',
                  transform: `translate3d(${txPct}%, ${yOffset}px, 0) rotate(${rotate}deg)`,
                  ...(skipEntrance
                    ? {}
                    : ({ '--card-enter-delay': `${200 + i * 50}ms` } as CSSProperties)),
                }}
                className={`card-glass-link ${
                  skipEntrance ? '' : 'card-enter-fade'
                } absolute bottom-0 flex h-[304px] w-[60vw] max-w-[248px] min-w-[214px] cursor-grab flex-col justify-between rounded-t-[24px] rounded-b-none p-5 text-left shadow-[0_14px_34px_rgba(10,11,14,0.13)] active:cursor-grabbing min-[390px]:h-[320px] sm:h-[455px] sm:w-[48vw] sm:max-w-[375px] sm:rounded-t-[28px] sm:p-6 md:h-[495px] md:max-w-[395px] md:p-7`}
                data-paused={!introReady ? 'true' : undefined}
              >
                {/* Card Header */}
                <div className="flex items-start justify-between gap-2">
                  <span className="font-display text-[1.18rem] font-medium tracking-tight text-white sm:text-[1.55rem] md:text-[1.7rem]">
                    {card.label}
                  </span>
                  <span className="font-display text-[1.18rem] font-medium text-white/95 sm:text-[1.55rem] md:text-[1.7rem]">
                    {card.index}
                  </span>
                </div>

                {/* Center Geometric Dot-Matrix SVG positioned cleanly above the ResumeDock pill */}
                <div className="my-auto flex items-center justify-center pb-14 sm:pb-24 md:pb-28">
                  <CardGeometricArt pattern={card.pattern} mobile />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop (lg+): Edge-to-edge soft pale blue-gray backdrop + fanned 6-card deck */}
      <div className="relative hidden lg:block">
        <svg
          viewBox="0 0 1440 360"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-[92%] w-[98%] max-w-[1880px]"
        >
          <path
            d="M 10 360 L 10 326 Q 8 296 36 282 L 510 62 Q 720 34 930 62 L 1404 282 Q 1432 296 1430 326 L 1430 360 Z"
            fill="#E6EDF7"
          />
        </svg>

        <div className="relative mx-auto max-w-[1520px] px-4 md:px-6">
          <div className="flex items-end justify-center -space-x-5 pt-6 xl:-space-x-4">
            {DECK_CARDS.map((card) => {
              const isCardHidden = hideAllCards || hiddenCardId === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  data-card-id={card.id}
                  data-card-rotate={card.rotateDeg}
                  onClick={() => onSelectPage(card.id)}
                  data-paused={!introReady ? 'true' : undefined}
                  style={{
                    backgroundColor: card.bg,
                    zIndex: card.zIndex,
                    visibility: isCardHidden ? 'hidden' : 'visible',
                    ...(skipEntrance
                      ? {}
                      : ({ '--card-enter-delay': `${card.enterDelayMs}ms` } as CSSProperties)),
                  }}
                  className={`card-glass-link ${
                    skipEntrance ? '' : 'card-enter-fade'
                  } group relative flex h-[270px] w-[172px] shrink-0 cursor-pointer flex-col justify-between rounded-t-[24px] rounded-b-[16px] p-4 text-left shadow-[0_14px_34px_rgba(10,11,14,0.12)] xl:h-[316px] xl:w-[210px] xl:p-5 2xl:h-[355px] 2xl:w-[244px] 2xl:p-6 ${card.tilt} ${card.offsetY}`}
                >
                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-1.5">
                    <span className="font-display text-[1.02rem] font-medium tracking-tight text-white xl:text-[1.16rem] 2xl:text-[1.28rem]">
                      {card.label}
                    </span>
                    <span className="font-display text-[1.02rem] font-medium text-white/95 xl:text-[1.16rem] 2xl:text-[1.28rem]">
                      {card.index}
                    </span>
                  </div>

                  {/* Center Geometric Dot-Matrix SVG */}
                  <div className="my-auto flex items-center justify-center pb-2">
                    <CardGeometricArt pattern={card.pattern} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
