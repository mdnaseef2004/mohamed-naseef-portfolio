import { CSSProperties } from 'react';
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

export function EducationPage() {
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
          <ol
            aria-label="Education timeline"
            tabIndex={0}
            className="edu-timeline-mobile sm:scale-110 md:scale-120"
          >
            {TIMELINE_MILESTONES.map((item) => (
              <li
                key={item.id}
                style={{ '--p': item.phase } as CSSProperties}
                className="edu-row-mobile"
              >
                <time className="edu-mobile-year">{item.year}</time>
                <span className="edu-mobile-degree">{item.degree}</span>
                <span className="edu-mobile-level">{item.level}</span>
              </li>
            ))}
          </ol>
        </motion.div>

        {/* Desktop Vertical Conveyor With Axis & Year Chips (lg+) */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.14, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:col-span-6 lg:block"
        >
          <div className="edu-timeline mx-auto w-full max-w-[420px]">
            <div className="edu-line" aria-hidden="true" />
            <ol aria-label="Education timeline" tabIndex={0} className="edu-rows">
              {TIMELINE_MILESTONES.map((item) => (
                <li
                  key={item.id}
                  style={{ '--p': item.phase } as CSSProperties}
                  className="edu-row-desktop"
                >
                  <time className="edu-chip">{item.year}</time>
                  <div className="min-w-0 flex-1">
                    <p className="edu-level-desktop truncate">{item.level}</p>
                    <p className="edu-degree-desktop">{item.degree}</p>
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
        className="relative mt-auto w-full overflow-hidden pt-4"
        aria-hidden="true"
      >
        {/* Mobile & Tablet (< lg): Continuous horizontal panoramic drift */}
        <div className="w-full overflow-hidden lg:hidden">
          <div className="edu-campus-track">
            <img
              src={naseefCampus}
              alt=""
              className="h-[245px] w-auto max-w-none shrink-0 select-none sm:h-[300px] md:h-[325px]"
              draggable={false}
            />
            <img
              src={naseefCampus}
              alt=""
              className="h-[245px] w-auto max-w-none shrink-0 select-none sm:h-[300px] md:h-[325px]"
              draggable={false}
            />
          </div>
        </div>

        {/* Desktop (lg+): Edge-to-edge static panoramic campus illustration */}
        <img
          src={naseefCampus}
          alt="Academic campuses illustration"
          className="hidden h-auto max-h-[305px] w-full select-none object-contain object-bottom lg:block xl:max-h-[330px]"
          draggable={false}
        />
      </motion.div>
    </section>
  );
}
