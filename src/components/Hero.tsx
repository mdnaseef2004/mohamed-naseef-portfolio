import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowRight,
  Cpu,
  Database,
  Download,
  GitBranch,
  Layers,
  Terminal,
  UserRound,
  Workflow,
} from 'lucide-react';
import { PROFILE } from '../data/profile';

interface HeroProps {
  onDownloadCV: () => void;
}

interface SystemFlowTab {
  id: string;
  label: string;
  subtitle: string;
  nodes: {
    step: string;
    name: string;
    detail: string;
  }[];
}

const SYSTEM_FLOWS: SystemFlowTab[] = [
  {
    id: 'crm',
    label: 'CRM Systems',
    subtitle: 'Admission & guest workflows',
    nodes: [
      { step: '01', name: 'Capture', detail: 'Structured student & guest intake' },
      { step: '02', name: 'Assign', detail: 'Institution & facility routing' },
      { step: '03', name: 'Report', detail: 'Centralized follow-up visibility' },
    ],
  },
  {
    id: 'automation',
    label: 'Workflow Ops',
    subtitle: 'Manual to digital pipelines',
    nodes: [
      { step: '01', name: 'Audit', detail: 'Map repetitive admin steps' },
      { step: '02', name: 'Structure', detail: 'Clean data & Excel/SQL models' },
      { step: '03', name: 'Automate', detail: 'Connected digital handoffs' },
    ],
  },
  {
    id: 'ai-dev',
    label: 'AI-Assisted Dev',
    subtitle: 'Rapid product engineering',
    nodes: [
      { step: '01', name: 'Architect', detail: 'Component & API structure' },
      { step: '02', name: 'Build', detail: 'React, Python & AI tooling' },
      { step: '03', name: 'Ship', detail: 'Maintainable production UI' },
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Hero({ onDownloadCV }: HeroProps) {
  const [activeFlowId, setActiveFlowId] = useState<string>('crm');
  const activeFlow =
    SYSTEM_FLOWS.find((flow) => flow.id === activeFlowId) ?? SYSTEM_FLOWS[0];

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#F5F6F8]/10 bg-[#101114] pt-28 pb-20 sm:pt-32 sm:pb-28 lg:pt-36 lg:pb-32"
    >
      {/* Subtle architectural background grid */}
      <div className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#151A24]/60 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Top Metadata Bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#F5F6F8]/10 pb-5"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#F5F6F8]/12 bg-[#151A24] px-3.5 py-1.5 text-xs font-medium text-[#F5F6F8]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4D7CFE] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#4D7CFE]" />
            </span>
            <span>{PROFILE.hero.availabilityText}</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#969BA5]">
            {PROFILE.identityTags.map((tag, idx) => (
              <span key={tag} className="inline-flex items-center gap-3">
                <span>{tag}</span>
                {idx < PROFILE.identityTags.length - 1 && (
                  <span className="text-[#4D7CFE]">/</span>
                )}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Main Editorial Split */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Large Typography Introduction */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7"
          >
            <motion.p
              variants={itemVariants}
              className="mb-4 font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#4D7CFE] sm:text-sm"
            >
              {PROFILE.fullName.toUpperCase()}
            </motion.p>

            <motion.h1
              variants={itemVariants}
              className="font-display text-4xl font-bold leading-[1.03] tracking-[-0.03em] text-[#F5F6F8] sm:text-5xl md:text-6xl xl:text-[4.25rem]"
            >
              {PROFILE.hero.mainHeadline}
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-6 max-w-2xl font-display text-lg font-medium leading-snug text-[#F5F6F8]/90 sm:text-xl"
            >
              {PROFILE.hero.supportingHeadline}
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="mt-4 max-w-xl text-base leading-relaxed text-[#969BA5]"
            >
              {PROFILE.hero.shortIntro}
            </motion.p>

            {/* Hero Actions */}
            <motion.div
              variants={itemVariants}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#4D7CFE] px-6 py-3.5 text-sm font-medium text-white transition-all duration-200 hover:bg-[#3d6ceb]"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={onDownloadCV}
                className="group inline-flex items-center gap-2 rounded-full border border-[#F5F6F8]/16 bg-[#151A24] px-6 py-3.5 text-sm font-medium text-[#F5F6F8] transition-colors duration-200 hover:border-[#4D7CFE]"
              >
                <Download className="h-4 w-4 text-[#4D7CFE] transition-transform duration-200 group-hover:translate-y-0.5" />
                <span>Download Resume</span>
              </button>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="group inline-flex items-center gap-2 rounded-full border border-transparent px-4 py-3.5 text-sm font-medium text-[#969BA5] transition-colors duration-200 hover:text-[#F5F6F8]"
              >
                <span>Contact Me</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </motion.div>

            {/* Subtle Technical Signature Strip */}
            <motion.div
              variants={itemVariants}
              className="mt-12 grid grid-cols-2 gap-4 border-t border-[#F5F6F8]/10 pt-6 sm:grid-cols-3"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#969BA5]">
                  Focus
                </p>
                <p className="mt-1 text-sm font-medium text-[#F5F6F8]">
                  CRM &amp; Web Systems
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#969BA5]">
                  Experience
                </p>
                <p className="mt-1 text-sm font-medium text-[#F5F6F8]">
                  1 Year • Digital Ops
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#969BA5]">
                  Education
                </p>
                <p className="mt-1 text-sm font-medium text-[#F5F6F8]">
                  BCA (2023–2026)
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Portrait Placeholder + Interactive Engineering Console */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-5 lg:col-span-5"
          >
            {/* Professional Photograph Placeholder (No Random Human Face) */}
            <div className="relative overflow-hidden rounded-2xl border border-[#F5F6F8]/12 bg-[#151A24] p-5">
              <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-[#969BA5]">
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#4D7CFE]" />
                  PORTRAIT_FRAME.RAW
                </span>
                <span>BLR // IN</span>
              </div>

              <div className="bg-fine-dots relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed border-[#F5F6F8]/18 bg-[#101114]/70 px-6 text-center">
                {/* Corner registration crosshairs */}
                <span className="absolute top-3 left-3 h-3 w-3 border-t border-l border-[#4D7CFE]/70" />
                <span className="absolute top-3 right-3 h-3 w-3 border-t border-r border-[#4D7CFE]/70" />
                <span className="absolute bottom-3 left-3 h-3 w-3 border-b border-l border-[#4D7CFE]/70" />
                <span className="absolute bottom-3 right-3 h-3 w-3 border-b border-r border-[#4D7CFE]/70" />

                <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#F5F6F8]/14 bg-[#151A24]">
                  <UserRound className="h-9 w-9 text-[#969BA5]" strokeWidth={1.5} />
                </div>

                <p className="mt-4 font-display text-sm font-semibold tracking-wide text-[#F5F6F8]">
                  MOHAMED NASEEF N.
                </p>
                <p className="mt-1 max-w-xs font-mono text-[11px] leading-relaxed text-[#969BA5]">
                  Professional Photograph Placeholder — Insert your studio portrait
                  asset here
                </p>
              </div>
            </div>

            {/* Interactive Software & Automation Architecture Explorer */}
            <div className="rounded-2xl border border-[#F5F6F8]/12 bg-[#151A24] p-5">
              <div className="flex items-center justify-between border-b border-[#F5F6F8]/10 pb-3.5">
                <div className="flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-[#4D7CFE]" />
                  <span className="font-mono text-xs font-medium text-[#F5F6F8]">
                    System Architecture Explorer
                  </span>
                </div>
                <span className="font-mono text-[11px] text-[#969BA5]">
                  Interactive
                </span>
              </div>

              {/* Interactive Mode Switcher */}
              <div
                className="mt-3.5 grid grid-cols-3 gap-1.5 rounded-xl bg-[#101114] p-1"
                role="tablist"
                aria-label="System workflows"
              >
                {SYSTEM_FLOWS.map((flow) => {
                  const selected = flow.id === activeFlowId;
                  return (
                    <button
                      key={flow.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveFlowId(flow.id)}
                      className={`rounded-lg px-2.5 py-2 text-center text-xs font-medium transition-all duration-200 ${
                        selected
                          ? 'bg-[#151A24] text-[#F5F6F8] ring-1 ring-[#4D7CFE]/60'
                          : 'text-[#969BA5] hover:text-[#F5F6F8]'
                      }`}
                    >
                      {flow.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex items-center justify-between text-xs text-[#969BA5]">
                <span>{activeFlow.subtitle}</span>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#4D7CFE]">
                  <Workflow className="h-3.5 w-3.5" />
                  3-stage pipeline
                </span>
              </div>

              {/* Pipeline Nodes */}
              <div className="mt-3.5 space-y-2">
                {activeFlow.nodes.map((node, index) => {
                  const Icon =
                    index === 0 ? Database : index === 1 ? GitBranch : Layers;
                  return (
                    <motion.div
                      key={`${activeFlow.id}-${node.step}`}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: index * 0.06,
                        duration: 0.3,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="flex items-center justify-between rounded-xl border border-[#F5F6F8]/8 bg-[#101114]/85 px-3.5 py-2.5"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-[11px] text-[#4D7CFE]">
                          {node.step}
                        </span>
                        <div>
                          <p className="text-xs font-semibold text-[#F5F6F8]">
                            {node.name}
                          </p>
                          <p className="text-[11px] text-[#969BA5]">
                            {node.detail}
                          </p>
                        </div>
                      </div>
                      <Icon className="h-3.5 w-3.5 shrink-0 text-[#969BA5]" />
                    </motion.div>
                  );
                })}
              </div>

              <div className="mt-3.5 flex items-center justify-between border-t border-[#F5F6F8]/8 pt-3 font-mono text-[11px] text-[#969BA5]">
                <span className="inline-flex items-center gap-1.5">
                  <Cpu className="h-3.5 w-3.5 text-[#4D7CFE]" />
                  Practical software craft
                </span>
                <span>Select a tab to inspect</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
