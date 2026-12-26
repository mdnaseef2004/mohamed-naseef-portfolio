import { motion } from 'framer-motion';
import {
  Bot,
  Code2,
  Cpu,
  Database,
  FileSpreadsheet,
  FileText,
  Globe,
  Headphones,
  Layers,
  LayoutTemplate,
  Palette,
  Plug,
  Settings2,
  Sparkles,
  TableProperties,
  TerminalSquare,
  Wand2,
  Workflow,
} from 'lucide-react';
import { SKILL_CATEGORIES, SkillIconName } from '../data/skills';

function SkillIcon({ name }: { name: SkillIconName }) {
  const iconClass = 'h-4.5 w-4.5 text-[#4D7CFE]';
  switch (name) {
    case 'python':
      return <TerminalSquare className={iconClass} />;
    case 'react':
      return <Code2 className={iconClass} />;
    case 'sql':
      return <Database className={iconClass} />;
    case 'html':
      return <LayoutTemplate className={iconClass} />;
    case 'css':
      return <Palette className={iconClass} />;
    case 'api':
      return <Plug className={iconClass} />;
    case 'web':
      return <Globe className={iconClass} />;
    case 'ai-dev':
      return <Bot className={iconClass} />;
    case 'ai-tools':
      return <Sparkles className={iconClass} />;
    case 'automation':
      return <Workflow className={iconClass} />;
    case 'process':
      return <Settings2 className={iconClass} />;
    case 'vibe':
      return <Wand2 className={iconClass} />;
    case 'crm':
      return <Layers className={iconClass} />;
    case 'data':
      return <TableProperties className={iconClass} />;
    case 'excel':
      return <FileSpreadsheet className={iconClass} />;
    case 'office':
      return <FileText className={iconClass} />;
    case 'reporting':
      return <Cpu className={iconClass} />;
    case 'support':
      return <Headphones className={iconClass} />;
  }
}

export function Skills() {
  return (
    <section
      id="skills"
      className="relative border-b border-[#F5F6F8]/10 bg-[#101114] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 flex flex-col justify-between gap-6 border-b border-[#F5F6F8]/10 pb-8 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#4D7CFE]">
              03 / CAPABILITIES &amp; TOOLKIT
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-[#F5F6F8] sm:text-5xl">
              Technical Skills &amp; Working Knowledge.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#969BA5]">
            A practical blend of web programming, AI-assisted engineering, and
            digital operations tooling applied to real organizational needs.
          </p>
        </motion.div>

        {/* Grouped Skill Categories */}
        <div className="space-y-12">
          {SKILL_CATEGORIES.map((category, catIndex) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: catIndex * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="grid grid-cols-1 gap-6 rounded-2xl border border-[#F5F6F8]/10 bg-[#151A24]/45 p-6 sm:p-8 lg:grid-cols-12"
            >
              {/* Category Header Column */}
              <div className="lg:col-span-4 lg:pr-6">
                <span className="font-mono text-xs text-[#4D7CFE]">
                  CATEGORY {category.index}
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F5F6F8]">
                  {category.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#969BA5]">
                  {category.subtitle}
                </p>
                <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-[#969BA5]/80">
                  {category.items.length} Core Areas
                </p>
              </div>

              {/* Interactive Skill Tiles */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3 lg:col-span-8">
                {category.items.map((skill) => (
                  <motion.div
                    key={skill.name}
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    className="group flex flex-col justify-between rounded-xl border border-[#F5F6F8]/10 bg-[#101114] p-4 transition-colors duration-200 hover:border-[#4D7CFE]/60 hover:bg-[#151A24]"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#F5F6F8]/10 bg-[#151A24] transition-colors group-hover:border-[#4D7CFE]/40">
                        <SkillIcon name={skill.icon} />
                      </div>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F5F6F8]/15 transition-colors group-hover:bg-[#4D7CFE]" />
                    </div>
                    <div className="mt-4">
                      <h4 className="font-display text-sm font-semibold text-[#F5F6F8]">
                        {skill.name}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#969BA5]">
                        {skill.context}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
