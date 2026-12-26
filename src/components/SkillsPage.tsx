import { useState } from 'react';
import { motion } from 'framer-motion';
import { CORE_COMPETENCIES, SKILL_CATEGORIES } from '../data/skills';
import { SkillBrandIcon } from './SkillBrandIcons';
import { DisciplineIllustration } from './SkillIllustrations';

export function SkillsPage() {
  const [activeTab, setActiveTab] = useState<string>('all');

  const totalSkills = SKILL_CATEGORIES.reduce(
    (sum, cat) => sum + cat.items.length,
    0
  );

  const visibleCategories =
    activeTab === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeTab);

  return (
    <section
      aria-label="Skills"
      className="relative min-h-[calc(100vh-5rem)] bg-[#FDFEFD] pb-32 sm:min-h-[calc(100vh-7rem)] lg:min-h-[calc(100vh-8rem)]"
    >
      <div className="mx-auto w-full max-w-[1220px] px-6 pt-8 sm:px-10 sm:pt-10 lg:px-14 lg:pt-12">
        {/* Editorial Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[660px]">
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[2.1rem] font-normal leading-[1.03] tracking-[-0.03em] text-black sm:text-[2.85rem] md:text-[3.1rem] lg:text-[3.75rem]"
            >
              Crafted Stack &amp;
              <br />
              Technical Capabilities
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 text-[16px] font-light leading-[1.55] text-[#343A40] sm:text-[18px] lg:text-[20px]"
            >
              A practical blend of web programming, AI-assisted engineering,
              analytics, and digital operations used to solve everyday workflow
              challenges.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.4 }}
            className="flex shrink-0 items-center gap-3 self-start rounded-full border border-[#E6EAEF] bg-white px-4 py-2 lg:self-end"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[#BF7FF2]" />
            <span className="font-mono text-xs text-[#343A40]">
              {SKILL_CATEGORIES.length} Disciplines · {totalSkills} Skills
            </span>
          </motion.div>
        </div>

        {/* Discipline Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter skills by discipline"
          className="mt-8 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'all'}
            onClick={() => setActiveTab('all')}
            className={`cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-all duration-200 sm:text-sm ${
              activeTab === 'all'
                ? 'bg-[#0A0B0E] text-white shadow-sm'
                : 'border border-[#E5E8EE] bg-white text-[#495057] hover:border-[#0A0B0E]/30 hover:text-[#0A0B0E]'
            }`}
          >
            All Disciplines
          </button>
          {SKILL_CATEGORIES.map((category) => {
            const isActive = activeTab === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(category.id)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-all duration-200 sm:text-sm ${
                  isActive
                    ? 'bg-[#0A0B0E] text-white shadow-sm'
                    : 'border border-[#E5E8EE] bg-white text-[#495057] hover:border-[#0A0B0E]/30 hover:text-[#0A0B0E]'
                }`}
              >
                {category.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Grouped Skill Sections */}
        <div className="mt-8 space-y-8">
          {visibleCategories.map((category, catIndex) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: Math.min(catIndex * 0.06, 0.24),
                duration: 0.42,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="grid grid-cols-1 gap-6 rounded-[24px] border border-[#E6EAEF] bg-white p-6 sm:p-8 lg:grid-cols-12"
            >
              {/* Category Header Column + Editorial Illustration */}
              <div className="flex flex-col justify-between lg:col-span-4 lg:pr-4">
                <div>
                  <span className="inline-flex items-center rounded-full bg-[#BF7FF2]/15 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-[#6D28D9]">
                    {category.index} · Discipline
                  </span>
                  <h2 className="mt-3.5 font-display text-[1.45rem] font-medium leading-[1.2] tracking-tight text-[#0A0B0E] sm:text-[1.65rem]">
                    {category.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#495057]">
                    {category.subtitle}
                  </p>
                  <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-[#8C939E]">
                    {category.items.length} Core Tools
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-center rounded-[18px] border border-[#F0F2F6] bg-[#FAFBFD] p-4 sm:p-5">
                  <DisciplineIllustration categoryId={category.id} />
                </div>
              </div>

              {/* Skill Cards with Colorful Tech & Brand Icons */}
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-8 xl:grid-cols-3">
                {category.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="group flex flex-col justify-between rounded-[16px] border border-[#EEF0F4] bg-[#FAFBFD] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#BF7FF2]/65 hover:bg-white hover:shadow-[0_10px_26px_rgba(10,11,14,0.05)]"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-[11px] border border-[#E7EBF2] bg-white shadow-[0_2px_8px_rgba(10,11,14,0.04)] transition-transform duration-200 group-hover:scale-105">
                        <SkillBrandIcon name={skill.icon} />
                      </div>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#DCDFE5] transition-colors group-hover:bg-[#BF7FF2]" />
                    </div>
                    <div className="mt-4">
                      <h3 className="font-display text-[15px] font-medium tracking-tight text-[#0A0B0E]">
                        {skill.name}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#5C6370]">
                        {skill.context}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Core Competencies Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.16, duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[22px] border border-[#E6EAEF] bg-white p-6 sm:flex-row sm:items-center sm:px-8"
        >
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7C3AED]">
              Core Competencies
            </span>
            <p className="mt-1 text-sm text-[#495057]">
              How technical skills translate into reliable team &amp; operational impact
            </p>
          </div>
          <ul className="flex flex-wrap gap-2">
            {CORE_COMPETENCIES.map((item) => (
              <li key={item}>
                <span className="inline-flex items-center rounded-full bg-[#F6F6F6] px-3.5 py-2 text-xs font-medium text-[#343A40] sm:text-[13px]">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
