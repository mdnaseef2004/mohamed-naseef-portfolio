import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import naseefCampus from '../assets/naseef-campus.png';

interface TimelineMilestone {
  id: string;
  year: string;
  level: string;
  degree: string;
  phase: number;
}

const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    id: 'sslc',
    year: '2020',
    level: 'SSLC · Ideal Matric, Gudalur',
    degree: 'Secondary Schooling',
    phase: 0.8333,
  },
  {
    id: 'hsc',
    year: '2021–23',
    level: 'Higher Secondary · GHSS Bitherkad',
    degree: 'Math & Computer Science',
    phase: 0.5,
  },
  {
    id: 'bca',
    year: '2023–26',
    level: 'Bachelor’s · Yenepoya University',
    degree: 'Computer Applications (BCA)',
    phase: 0.1667,
  },
];

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return reduced;
}

function useVerticalConveyor(
  itemRefs: React.MutableRefObject<(HTMLLIElement | null)[]>,
  phases: number[],
  cycleMs: number,
  travelHalfPx: number,
  minScale: number,
  alignLeft: boolean,
  reducedMotion: boolean
) {
  const pausedRef = useRef(false);

  useEffect(() => {
    if (reducedMotion) {
      itemRefs.current.forEach((el) => {
        if (!el) return;
        el.style.transform = 'none';
        el.style.opacity = '1';
      });
      return;
    }

    let rafId = 0;
    let progress = 0;
    let lastTs = performance.now();

    const applyFrame = (p: number) => {
      phases.forEach((phase, idx) => {
        const el = itemRefs.current[idx];
        if (!el) return;

        // u wraps seamlessly in [0, 1): 0 = bottom entry, 0.5 = center spotlight, 1 = top exit
        const u = (p + phase) % 1;
        const y = (0.5 - u) * 2 * travelHalfPx;
        const dist = Math.abs(u - 0.5) * 2; // 0 at center, 1 at top/bottom edge
        const bell = Math.max(0, Math.cos((dist * Math.PI) / 2));

        const opacity = Math.max(0, Math.min(1, bell * 1.18));
        const scale = minScale + (1 - minScale) * Math.pow(bell, 1.5);

        el.style.transformOrigin = alignLeft ? 'left center' : 'center center';
        el.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
        el.style.opacity = opacity.toFixed(3);
      });
    };

    applyFrame(0);

    const tick = (now: number) => {
      const dt = Math.min(64, Math.max(0, now - lastTs));
      lastTs = now;
      if (!pausedRef.current) {
        progress = (progress + dt / cycleMs) % 1;
        applyFrame(progress);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [itemRefs, phases, cycleMs, travelHalfPx, minScale, alignLeft, reducedMotion]);

  return {
    onMouseEnter: () => {
      pausedRef.current = true;
    },
    onMouseLeave: () => {
      pausedRef.current = false;
    },
  };
}

const MILESTONE_PHASES = TIMELINE_MILESTONES.map((m) => m.phase);

export function EducationPage() {
  const reducedMotion = usePrefersReducedMotion();
  const mobileRowRefs = useRef<(HTMLLIElement | null)[]>([]);
  const desktopRowRefs = useRef<(HTMLLIElement | null)[]>([]);

  useVerticalConveyor(
    mobileRowRefs,
    MILESTONE_PHASES,
    12000,
    118,
    0.86,
    false,
    reducedMotion
  );

  const desktopHover = useVerticalConveyor(
    desktopRowRefs,
    MILESTONE_PHASES,
    14000,
    132,
    0.84,
    true,
    reducedMotion
  );

  return (
    <section
      aria-label="Education"
      className="relative flex min-h-[calc(100vh-5rem)] flex-col justify-between overflow-x-clip bg-[#FDFEFD] sm:min-h-[calc(100vh-7rem)] lg:min-h-[calc(100vh-8rem)]"
    >
      {/* Upper Intro + Continuous Vertical Timeline Band */}
      <div className="mx-auto flex w-full max-w-[1220px] flex-1 flex-col items-center justify-center px-6 pt-6 sm:px-10 sm:pt-8 lg:grid lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-14 lg:pt-8">
        {/* Left Editorial Intro */}
        <div className="flex max-w-[330px] flex-col items-center text-center sm:max-w-[580px] lg:col-span-6 lg:max-w-[540px] lg:items-start lg:text-left">
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[2.1rem] font-normal leading-[1.03] tracking-[-0.03em] text-black sm:text-[2.85rem] md:text-[3.1rem] lg:text-[3.75rem] xl:text-[4.15rem]"
          >
            The Foundation
            <br />
            Behind My Work
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 text-[16px] font-light leading-[1.52] text-[#343A40] sm:mt-5 sm:text-[18px] md:text-[19px] lg:text-[20px] xl:text-[22px]"
          >
            An academic journey from the Nilgiris to Yenepoya — building
            fundamentals in mathematics, computer science, databases, and
            practical software systems.
          </motion.p>
        </div>

        {/* Mobile & Portrait Tablet Stacked Vertical Conveyor (< lg) */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.14, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex w-full justify-center sm:mt-10 lg:hidden"
        >
          <div className="edu-conveyor-mobile relative w-full max-w-[380px] sm:max-w-[440px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-10 h-14 bg-gradient-to-b from-[#FDFEFD] to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-14 bg-gradient-to-t from-[#FDFEFD] to-transparent"
            />

            <ol
              aria-label="Education timeline"
              className={
                reducedMotion
                  ? 'flex flex-col items-center gap-5 py-2'
                  : 'relative h-[236px] w-full overflow-hidden sm:h-[260px]'
              }
            >
              {TIMELINE_MILESTONES.map((item, idx) => (
                <li
                  key={item.id}
                  ref={(el) => {
                    mobileRowRefs.current[idx] = el;
                  }}
                  className={
                    reducedMotion
                      ? 'flex flex-col items-center text-center'
                      : 'edu-conveyor-item absolute inset-x-0 top-1/2 -mt-[40px] flex flex-col items-center px-2 text-center will-change-[transform,opacity]'
                  }
                >
                  <time className="text-[14px] font-medium tracking-wide text-[#001524] sm:text-[15px]">
                    {item.year}
                  </time>
                  <span className="mt-0.5 font-display text-[22px] font-medium leading-[1.15] tracking-[-0.02em] text-[#001524] sm:text-[26px]">
                    {item.degree}
                  </span>
                  <span className="mt-1 text-[14px] font-light text-[#343A40] sm:text-[16px]">
                    {item.level}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </motion.div>

        {/* Desktop Vertical Conveyor With Axis & Year Chips (lg+) */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.14, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:col-span-6 lg:block"
        >
          <div
            onMouseEnter={desktopHover.onMouseEnter}
            onMouseLeave={desktopHover.onMouseLeave}
            className="relative mx-auto w-full max-w-[430px]"
          >
            {!reducedMotion && (
              <>
                <div className="edu-line" aria-hidden="true" />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 z-10 h-14 bg-gradient-to-b from-[#FDFEFD] to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-14 bg-gradient-to-t from-[#FDFEFD] to-transparent"
                />
              </>
            )}

            <ol
              aria-label="Education timeline"
              className={
                reducedMotion
                  ? 'flex flex-col gap-5 py-2'
                  : 'relative h-[270px] w-full overflow-hidden'
              }
            >
              {TIMELINE_MILESTONES.map((item, idx) => (
                <li
                  key={item.id}
                  ref={(el) => {
                    desktopRowRefs.current[idx] = el;
                  }}
                  className={
                    reducedMotion
                      ? 'flex items-center gap-6'
                      : 'edu-conveyor-item absolute inset-x-0 top-1/2 -mt-[28px] flex items-center gap-6 will-change-[transform,opacity]'
                  }
                >
                  <time className="relative z-2 w-[68px] shrink-0 bg-[#FDFEFD] py-1.5 text-center font-sans text-[14px] font-medium text-[#001524]">
                    {item.year}
                  </time>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[15px] leading-tight text-[#343A40]">
                      {item.level}
                    </p>
                    <p className="font-display text-[24px] leading-[1.15] tracking-[-0.02em] text-[#001524]">
                      {item.degree}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </motion.div>
      </div>

      {/* Bottom Illustrated Campus Skyline Panorama */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none relative mt-auto w-full overflow-hidden pt-4"
        aria-hidden="true"
      >
        {/* Mobile & Tablet (< lg): Continuous horizontal panoramic drift */}
        <div className="w-full overflow-hidden lg:hidden">
          <div className="edu-campus-track">
            <img
              src={naseefCampus}
              alt=""
              loading="eager"
              decoding="sync"
              className="aspect-[1344/423] h-[245px] w-auto max-w-none shrink-0 select-none sm:h-[300px] md:h-[325px]"
              draggable={false}
            />
            <img
              src={naseefCampus}
              alt=""
              loading="eager"
              decoding="sync"
              className="aspect-[1344/423] h-[245px] w-auto max-w-none shrink-0 select-none sm:h-[300px] md:h-[325px]"
              draggable={false}
            />
          </div>
        </div>

        {/* Desktop (lg+): Edge-to-edge static panoramic campus illustration */}
        <img
          src={naseefCampus}
          alt="Academic campuses illustration"
          loading="eager"
          className="hidden h-auto max-h-[305px] w-full select-none object-contain object-bottom lg:block xl:max-h-[330px]"
          draggable={false}
        />
      </motion.div>
    </section>
  );
}
