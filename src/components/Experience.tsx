import { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Building2, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { EXPERIENCE_DATA, ResponsibilityItem } from '../data/experience';

type DomainFilter = 'All' | ResponsibilityItem['domain'];

const FILTERS: DomainFilter[] = [
  'All',
  'CRM & Platforms',
  'Operations & Data',
  'Process & Support',
];

export function Experience() {
  const entry = EXPERIENCE_DATA[0];
  const [selectedFilter, setSelectedFilter] = useState<DomainFilter>('All');
  const [activeRespId, setActiveRespId] = useState<string>(
    entry.responsibilities[0].id
  );

  const visibleResponsibilities =
    selectedFilter === 'All'
      ? entry.responsibilities
      : entry.responsibilities.filter((r) => r.domain === selectedFilter);

  return (
    <section
      id="experience"
      className="relative border-b border-[#F5F6F8]/10 bg-[#151A24]/35 py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 flex flex-col justify-between gap-6 border-b border-[#F5F6F8]/10 pb-8 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#4D7CFE]">
              02 / EXPERIENCE
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-[#F5F6F8] sm:text-5xl">
              Operational Craft &amp; Systems.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#969BA5]">
            Bridging day-to-day administrative operations with practical CRM
            solutions, platform support, and structured digital workflows.
          </p>
        </motion.div>

        {/* Editorial Timeline Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 gap-10 lg:grid-cols-12"
        >
          {/* Left Timeline Anchor Column */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-2xl border border-[#F5F6F8]/12 bg-[#151A24] p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#4D7CFE]/40 bg-[#4D7CFE]/10 px-3 py-1 font-mono text-xs font-medium text-[#4D7CFE]">
                  <Calendar className="h-3.5 w-3.5" />
                  {entry.duration}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5F6F8]/12 bg-[#101114] px-3 py-1 text-xs text-[#969BA5]">
                  <MapPin className="h-3.5 w-3.5 text-[#969BA5]" />
                  {entry.location}
                </span>
              </div>

              <div className="mt-6 flex items-start gap-3.5">
                <div className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F5F6F8]/14 bg-[#101114]">
                  <Building2 className="h-5 w-5 text-[#4D7CFE]" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-[#F5F6F8]">
                    {entry.organization}
                  </h3>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-[#F5F6F8]/85">
                    <Briefcase className="h-3.5 w-3.5 text-[#4D7CFE]" />
                    {entry.role}
                  </p>
                </div>
              </div>

              <p className="mt-6 border-t border-[#F5F6F8]/10 pt-5 text-base leading-relaxed text-[#969BA5]">
                {entry.description}
              </p>

              {/* Domain Filter */}
              <div className="mt-7 border-t border-[#F5F6F8]/10 pt-5">
                <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#969BA5]">
                  Filter Responsibilities
                </p>
                <div className="flex flex-wrap gap-2">
                  {FILTERS.map((filter) => {
                    const active = selectedFilter === filter;
                    return (
                      <button
                        key={filter}
                        type="button"
                        onClick={() => setSelectedFilter(filter)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 ${
                          active
                            ? 'bg-[#4D7CFE] text-white'
                            : 'border border-[#F5F6F8]/12 bg-[#101114] text-[#969BA5] hover:border-[#F5F6F8]/30 hover:text-[#F5F6F8]'
                        }`}
                      >
                        {filter}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Editorial Responsibilities Timeline */}
          <div className="lg:col-span-7">
            <div className="relative border-l border-[#F5F6F8]/12 pl-6 sm:pl-8">
              <div className="space-y-3">
                {visibleResponsibilities.map((item, idx) => {
                  const isExpanded = activeRespId === item.id;
                  return (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{ duration: 0.35, delay: idx * 0.03 }}
                      onClick={() => setActiveRespId(item.id)}
                      className={`group relative cursor-pointer rounded-xl border p-5 transition-all duration-200 ${
                        isExpanded
                          ? 'border-[#4D7CFE]/60 bg-[#151A24]'
                          : 'border-[#F5F6F8]/10 bg-[#101114]/90 hover:border-[#F5F6F8]/25 hover:bg-[#151A24]/65'
                      }`}
                    >
                      {/* Timeline Node Dot */}
                      <span
                        className={`absolute top-6 -left-[31px] h-2.5 w-2.5 rounded-full border-2 border-[#101114] transition-colors sm:-left-[39px] ${
                          isExpanded
                            ? 'bg-[#4D7CFE]'
                            : 'bg-[#969BA5]/50 group-hover:bg-[#F5F6F8]'
                        }`}
                      />

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs text-[#4D7CFE]">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <h4 className="font-display text-base font-semibold text-[#F5F6F8] sm:text-lg">
                            {item.title}
                          </h4>
                        </div>
                        <span className="rounded-full border border-[#F5F6F8]/10 bg-[#101114] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#969BA5]">
                          {item.domain}
                        </span>
                      </div>

                      <p className="mt-2.5 flex items-start gap-2 text-sm leading-relaxed text-[#969BA5]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4D7CFE]/80" />
                        <span>{item.summary}</span>
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
