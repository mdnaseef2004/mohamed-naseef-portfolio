import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Award, ChevronDown } from 'lucide-react';
import {
  CERTIFICATIONS,
  CERTIFICATION_CATEGORIES,
  CertificationCategory,
  CertificationItem,
} from '../data/certifications';

function CertificationCard({
  item,
  index,
}: {
  item: CertificationItem;
  index: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const hasCourses = Boolean(item.courses && item.courses.length > 0);

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: Math.min(0.04 * index, 0.32),
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex flex-col justify-between rounded-[20px] border border-[#E6EAEF] bg-white p-5 transition-all duration-200 hover:border-[#2BC0B4]/60 hover:shadow-[0_12px_32px_rgba(10,11,14,0.06)] sm:p-6"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2BC0B4]/12 px-2.5 py-1 font-mono text-[11px] font-medium text-[#0E746D]">
            <Award className="h-3.5 w-3.5" aria-hidden="true" />
            {item.kind}
          </span>
          <span className="font-mono text-xs text-[#6E7480]">{item.date}</span>
        </div>

        <h2 className="mt-3.5 font-display text-[1.15rem] font-medium leading-[1.28] tracking-tight text-[#0A0B0E] sm:text-[1.25rem]">
          {item.title}
        </h2>

        <p className="mt-2 text-sm text-[#495057]">
          <span className="font-medium text-[#0A0B0E]">{item.issuer}</span>
          {item.instructor ? (
            <span className="text-[#6E7480]"> · {item.instructor}</span>
          ) : null}
        </p>

        {hasCourses && (
          <div className="mt-3.5">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs font-medium text-[#0E746D] transition-colors hover:text-[#0A0B0E]"
            >
              <span>
                {expanded ? 'Hide' : 'View'} {item.courses!.length} included courses
              </span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  expanded ? 'rotate-180' : ''
                }`}
              />
            </button>

            {expanded && (
              <ul className="mt-2.5 space-y-1.5 border-l-2 border-[#2BC0B4]/35 pl-3 text-xs leading-relaxed text-[#495057]">
                {item.courses!.map((course) => (
                  <li key={course}>{course}</li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-[#F0F2F5] pt-3.5">
        <span className="font-mono text-[11px] uppercase tracking-wider text-[#8C939E]">
          ID · {item.id}
        </span>
        <a
          href={item.verifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-medium text-[#0A0B0E] transition-colors hover:text-[#0E746D]"
        >
          <span>Verify Certificate</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </motion.article>
  );
}

export function CertificationPage() {
  const [activeCategory, setActiveCategory] = useState<'All' | CertificationCategory>(
    'All'
  );

  const filtered =
    activeCategory === 'All'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((item) => item.category === activeCategory);

  return (
    <section
      aria-label="Certifications"
      className="relative min-h-[calc(100vh-5rem)] bg-[#FDFEFD] pb-32 sm:min-h-[calc(100vh-7rem)] lg:min-h-[calc(100vh-8rem)]"
    >
      <div className="mx-auto w-full max-w-[1220px] px-6 pt-8 sm:px-10 sm:pt-10 lg:px-14 lg:pt-12">
        {/* Editorial Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[640px]">
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[2.1rem] font-normal leading-[1.03] tracking-[-0.03em] text-black sm:text-[2.85rem] md:text-[3.1rem] lg:text-[3.75rem]"
            >
              Verified Credentials
              <br />
              &amp; Continuous Learning
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 text-[16px] font-light leading-[1.55] text-[#343A40] sm:text-[18px] lg:text-[20px]"
            >
              {CERTIFICATIONS.length} completed Coursera courses, specializations,
              guided projects, and professional certificates spanning AI, data
              analytics, computer science, leadership, and UI design.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.4 }}
            className="flex shrink-0 items-center gap-3 self-start rounded-full border border-[#E6EAEF] bg-white px-4 py-2 lg:self-end"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[#2BC0B4]" />
            <span className="font-mono text-xs text-[#343A40]">
              {filtered.length} {filtered.length === 1 ? 'Credential' : 'Credentials'} Shown
            </span>
          </motion.div>
        </div>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter certifications by discipline"
          className="mt-8 flex flex-wrap gap-2"
        >
          {CERTIFICATION_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-all duration-200 sm:text-sm ${
                  isActive
                    ? 'bg-[#0A0B0E] text-white shadow-sm'
                    : 'border border-[#E5E8EE] bg-white text-[#495057] hover:border-[#0A0B0E]/30 hover:text-[#0A0B0E]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Credentials Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, idx) => (
            <CertificationCard key={item.id} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
