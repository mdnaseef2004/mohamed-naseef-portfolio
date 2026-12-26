import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Coffee,
  Database,
  DatabaseZap,
  FileSpreadsheet,
  Globe,
  GraduationCap,
  Headphones,
  Hotel,
  ImagePlus,
  Layers,
  MapPin,
  Settings2,
  Sparkles,
  Tags,
  Trophy,
  Users,
  UtensilsCrossed,
  Watch,
} from 'lucide-react';
import {
  EXPERIENCE_DATA,
  ExperienceEntry,
  ResponsibilityItem,
} from '../data/experience';
import {
  DataAnnotationIllustration,
  EventSystemsIllustration,
  ExperienceHubIllustration,
  FreelanceShowcaseIllustration,
} from './SkillIllustrations';

type DomainFilter = 'All' | ResponsibilityItem['domain'];

const FILTERS: DomainFilter[] = [
  'All',
  'CRM & Platforms',
  'Operations & Data',
  'Process & Support',
  'Client Websites',
  'Hospitality & Booking',
  'Event Platforms',
  'Data & Scoring Systems',
  'Creative Web Tools',
];

interface RoleTheme {
  accentHex: string;
  badgeBg: string;
  badgeText: string;
  iconBg: string;
  iconText: string;
  activeBorder: string;
  dotBg: string;
  ringBg: string;
}

const ROLE_THEMES: Record<ExperienceEntry['illustration'], RoleTheme> = {
  operations: {
    accentHex: '#CF6C6E',
    badgeBg: 'bg-[#CF6C6E]/14',
    badgeText: 'text-[#B44A4C]',
    iconBg: 'bg-[#CF6C6E]/15',
    iconText: 'text-[#B44A4C]',
    activeBorder: 'border-[#CF6C6E]/65',
    dotBg: 'bg-[#CF6C6E]',
    ringBg: 'ring-[#CF6C6E]/18',
  },
  annotation: {
    accentHex: '#4D7CFE',
    badgeBg: 'bg-[#4D7CFE]/14',
    badgeText: 'text-[#2554D9]',
    iconBg: 'bg-[#4D7CFE]/15',
    iconText: 'text-[#2554D9]',
    activeBorder: 'border-[#4D7CFE]/65',
    dotBg: 'bg-[#4D7CFE]',
    ringBg: 'ring-[#4D7CFE]/18',
  },
  freelance: {
    accentHex: '#D99B1E',
    badgeBg: 'bg-[#ECB744]/20',
    badgeText: 'text-[#9A6700]',
    iconBg: 'bg-[#ECB744]/22',
    iconText: 'text-[#9A6700]',
    activeBorder: 'border-[#ECB744]/75',
    dotBg: 'bg-[#D99B1E]',
    ringBg: 'ring-[#ECB744]/22',
  },
  events: {
    accentHex: '#9333EA',
    badgeBg: 'bg-[#BF7FF2]/18',
    badgeText: 'text-[#6D28D9]',
    iconBg: 'bg-[#BF7FF2]/20',
    iconText: 'text-[#6D28D9]',
    activeBorder: 'border-[#BF7FF2]/75',
    dotBg: 'bg-[#9333EA]',
    ringBg: 'ring-[#BF7FF2]/22',
  },
};

interface ItemVisual {
  iconBg: string;
  iconText: string;
  pillBg: string;
  pillText: string;
  Icon: typeof Layers;
}

function getResponsibilityVisual(item: ResponsibilityItem): ItemVisual {
  switch (item.id) {
    case 'crm-dev':
      return {
        iconBg: 'bg-[#CF6C6E]/15',
        iconText: 'text-[#B44A4C]',
        pillBg: 'bg-[#CF6C6E]/12',
        pillText: 'text-[#B44A4C]',
        Icon: Layers,
      };
    case 'admission-dig':
      return {
        iconBg: 'bg-[#10B981]/14',
        iconText: 'text-[#047857]',
        pillBg: 'bg-[#10B981]/12',
        pillText: 'text-[#047857]',
        Icon: GraduationCap,
      };
    case 'guest-platform':
      return {
        iconBg: 'bg-[#2BC0B4]/16',
        iconText: 'text-[#0E746D]',
        pillBg: 'bg-[#2BC0B4]/14',
        pillText: 'text-[#0E746D]',
        Icon: Users,
      };
    case 'web-support':
      return {
        iconBg: 'bg-[#4D7CFE]/15',
        iconText: 'text-[#2554D9]',
        pillBg: 'bg-[#4D7CFE]/12',
        pillText: 'text-[#2554D9]',
        Icon: Globe,
      };
    case 'digital-ops':
      return {
        iconBg: 'bg-[#8B5CF6]/15',
        iconText: 'text-[#6D28D9]',
        pillBg: 'bg-[#8B5CF6]/12',
        pillText: 'text-[#6D28D9]',
        Icon: Sparkles,
      };
    case 'data-mgmt':
      return {
        iconBg: 'bg-[#0EA5E9]/15',
        iconText: 'text-[#0369A1]',
        pillBg: 'bg-[#0EA5E9]/12',
        pillText: 'text-[#0369A1]',
        Icon: FileSpreadsheet,
      };
    case 'crm-reports':
      return {
        iconBg: 'bg-[#F59E0B]/16',
        iconText: 'text-[#B45309]',
        pillBg: 'bg-[#F59E0B]/14',
        pillText: 'text-[#B45309]',
        Icon: BarChart3,
      };
    case 'meetings':
      return {
        iconBg: 'bg-[#EC4899]/14',
        iconText: 'text-[#BE185D]',
        pillBg: 'bg-[#EC4899]/12',
        pillText: 'text-[#BE185D]',
        Icon: Calendar,
      };
    case 'process-imp':
      return {
        iconBg: 'bg-[#14B8A6]/15',
        iconText: 'text-[#0F766E]',
        pillBg: 'bg-[#14B8A6]/12',
        pillText: 'text-[#0F766E]',
        Icon: Settings2,
      };
    case 'tech-support':
      return {
        iconBg: 'bg-[#6366F1]/15',
        iconText: 'text-[#4338CA]',
        pillBg: 'bg-[#6366F1]/12',
        pillText: 'text-[#4338CA]',
        Icon: Headphones,
      };
    case 'data-entry':
      return {
        iconBg: 'bg-[#4D7CFE]/15',
        iconText: 'text-[#2554D9]',
        pillBg: 'bg-[#4D7CFE]/12',
        pillText: 'text-[#2554D9]',
        Icon: DatabaseZap,
      };
    case 'data-annotation':
      return {
        iconBg: 'bg-[#BF7FF2]/18',
        iconText: 'text-[#6D28D9]',
        pillBg: 'bg-[#BF7FF2]/14',
        pillText: 'text-[#6D28D9]',
        Icon: Tags,
      };
    case 'data-cleaning':
      return {
        iconBg: 'bg-[#10B981]/15',
        iconText: 'text-[#047857]',
        pillBg: 'bg-[#10B981]/12',
        pillText: 'text-[#047857]',
        Icon: CheckCircle2,
      };
    case 'batch-delivery':
      return {
        iconBg: 'bg-[#0EA5E9]/15',
        iconText: 'text-[#0369A1]',
        pillBg: 'bg-[#0EA5E9]/12',
        pillText: 'text-[#0369A1]',
        Icon: Clock,
      };
    case 'watch-websites':
      return {
        iconBg: 'bg-[#F59E0B]/18',
        iconText: 'text-[#9A6700]',
        pillBg: 'bg-[#F59E0B]/14',
        pillText: 'text-[#9A6700]',
        Icon: Watch,
      };
    case 'cafe-menu':
      return {
        iconBg: 'bg-[#EA580C]/14',
        iconText: 'text-[#C2410C]',
        pillBg: 'bg-[#EA580C]/12',
        pillText: 'text-[#C2410C]',
        Icon: Coffee,
      };
    case 'restaurant-web':
      return {
        iconBg: 'bg-[#CF6C6E]/16',
        iconText: 'text-[#B44A4C]',
        pillBg: 'bg-[#CF6C6E]/12',
        pillText: 'text-[#B44A4C]',
        Icon: UtensilsCrossed,
      };
    case 'hotel-booking':
      return {
        iconBg: 'bg-[#4D7CFE]/15',
        iconText: 'text-[#2554D9]',
        pillBg: 'bg-[#4D7CFE]/12',
        pillText: 'text-[#2554D9]',
        Icon: Hotel,
      };
    case 'meelad-fest':
      return {
        iconBg: 'bg-[#10B981]/15',
        iconText: 'text-[#047857]',
        pillBg: 'bg-[#10B981]/12',
        pillText: 'text-[#047857]',
        Icon: Trophy,
      };
    case 'sahityotsav-marks':
      return {
        iconBg: 'bg-[#4D7CFE]/15',
        iconText: 'text-[#2554D9]',
        pillBg: 'bg-[#4D7CFE]/12',
        pillText: 'text-[#2554D9]',
        Icon: ClipboardCheck,
      };
    case 'poster-frame-sites':
      return {
        iconBg: 'bg-[#BF7FF2]/18',
        iconText: 'text-[#6D28D9]',
        pillBg: 'bg-[#BF7FF2]/14',
        pillText: 'text-[#6D28D9]',
        Icon: ImagePlus,
      };
    default:
      return {
        iconBg: 'bg-[#4D7CFE]/14',
        iconText: 'text-[#2554D9]',
        pillBg: 'bg-[#4D7CFE]/12',
        pillText: 'text-[#2554D9]',
        Icon: Layers,
      };
  }
}

function ExperienceRoleBlock({
  entry,
  entryIndex,
}: {
  entry: ExperienceEntry;
  entryIndex: number;
}) {
  const theme = ROLE_THEMES[entry.illustration];
  const availableFilters = FILTERS.filter(
    (f) => f === 'All' || entry.responsibilities.some((r) => r.domain === f)
  );
  const [selectedFilter, setSelectedFilter] = useState<DomainFilter>('All');
  const [activeRespId, setActiveRespId] = useState<string>(
    entry.responsibilities[0].id
  );

  const visibleResponsibilities =
    selectedFilter === 'All'
      ? entry.responsibilities
      : entry.responsibilities.filter((item) => item.domain === selectedFilter);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
      {/* Left Sticky Role Anchor */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.08 + entryIndex * 0.06,
          duration: 0.45,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="lg:col-span-5"
      >
        <div
          style={{ borderTopColor: theme.accentHex, borderTopWidth: '3px' }}
          className="rounded-[24px] border border-[#E6EAEF] bg-white p-6 shadow-[0_6px_24px_rgba(10,11,14,0.03)] sm:p-8 lg:sticky lg:top-28"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-medium ${theme.badgeBg} ${theme.badgeText}`}
            >
              <Clock className="h-3.5 w-3.5" />
              {entry.duration}
            </span>
            {entry.period ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6EAEF] bg-[#FAFBFD] px-3 py-1 font-mono text-xs text-[#495057]">
                <Calendar className="h-3.5 w-3.5 text-[#4D7CFE]" />
                {entry.period}
              </span>
            ) : null}
            {entry.location ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6EAEF] bg-[#FAFBFD] px-3 py-1 text-xs text-[#495057]">
                <MapPin className="h-3.5 w-3.5 text-[#CF6C6E]" />
                {entry.location}
              </span>
            ) : null}
          </div>

          <div className="mt-6 flex items-start gap-3.5">
            <div
              className={`mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] ${theme.iconBg}`}
            >
              {entry.illustration === 'annotation' ? (
                <Database className={`h-5 w-5 ${theme.iconText}`} />
              ) : entry.illustration === 'freelance' ? (
                <Globe className={`h-5 w-5 ${theme.iconText}`} />
              ) : entry.illustration === 'events' ? (
                <Trophy className={`h-5 w-5 ${theme.iconText}`} />
              ) : (
                <Building2 className={`h-5 w-5 ${theme.iconText}`} />
              )}
            </div>
            <div>
              <h2 className="font-display text-[1.4rem] font-medium leading-tight tracking-tight text-[#0A0B0E] sm:text-[1.6rem]">
                {entry.organization}
              </h2>
              <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-[#495057]">
                <Briefcase
                  className="h-3.5 w-3.5 shrink-0"
                  style={{ color: theme.accentHex }}
                />
                <span>{entry.role}</span>
              </p>
            </div>
          </div>

          <p className="mt-6 border-t border-[#F0F2F5] pt-5 text-[15px] leading-[1.6] text-[#495057]">
            {entry.description}
          </p>

          {/* Visual Preview */}
          <div className="mt-5 rounded-[16px] border border-[#F0F2F5] bg-[#FAFBFD] p-3.5">
            {entry.illustration === 'annotation' ? (
              <DataAnnotationIllustration />
            ) : entry.illustration === 'freelance' ? (
              <FreelanceShowcaseIllustration />
            ) : entry.illustration === 'events' ? (
              <EventSystemsIllustration />
            ) : (
              <ExperienceHubIllustration />
            )}
          </div>

          {/* Domain Filter */}
          {availableFilters.length > 2 && (
            <div className="mt-6 border-t border-[#F0F2F5] pt-5">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#6E7480]">
                Filter Responsibilities ({visibleResponsibilities.length})
              </p>
              <div className="flex flex-wrap gap-2">
                {availableFilters.map((filter) => {
                  const active = selectedFilter === filter;
                  return (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => setSelectedFilter(filter)}
                      className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 ${
                        active
                          ? 'bg-[#0A0B0E] text-white shadow-sm'
                          : 'border border-[#E5E8EE] bg-[#FAFBFD] text-[#495057] hover:border-[#0A0B0E]/30 hover:text-[#0A0B0E]'
                      }`}
                    >
                      {filter}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </motion.div>

      {/* Right Vertical Responsibilities Timeline */}
      <div className="lg:col-span-7">
        <div className="relative border-l border-[#E6EAEF] pl-5 sm:pl-8">
          <div className="space-y-3.5">
            {visibleResponsibilities.map((item, idx) => {
              const isActive = activeRespId === item.id;
              const visual = getResponsibilityVisual(item);
              const ItemIcon = visual.Icon;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: Math.min(idx * 0.04, 0.28),
                    duration: 0.36,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setActiveRespId(item.id)}
                    aria-expanded={isActive}
                    className={`group relative w-full cursor-pointer rounded-[18px] border p-5 text-left transition-all duration-200 ${
                      isActive
                        ? `${theme.activeBorder} bg-white shadow-[0_12px_30px_rgba(10,11,14,0.06)]`
                        : 'border-[#E6EAEF] bg-white hover:border-[#CBD5E1] hover:shadow-[0_6px_18px_rgba(10,11,14,0.04)]'
                    }`}
                  >
                    {/* Timeline Node Dot */}
                    <span
                      aria-hidden="true"
                      className={`absolute top-6 -left-[25px] h-2.5 w-2.5 rounded-full border-2 border-[#FDFEFD] transition-all sm:-left-[37px] ${
                        isActive
                          ? `${theme.dotBg} ring-4 ${theme.ringBg}`
                          : `${theme.dotBg} opacity-45 group-hover:opacity-100`
                      }`}
                    />

                    <div className="flex flex-wrap items-start justify-between gap-2.5">
                      <div className="flex items-start gap-3">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px] transition-transform duration-200 group-hover:scale-105 ${visual.iconBg}`}
                        >
                          <ItemIcon className={`h-4.5 w-4.5 ${visual.iconText}`} />
                        </span>
                        <h3 className="pt-1 font-display text-[1.02rem] font-medium leading-snug tracking-tight text-[#0A0B0E] sm:text-[1.1rem]">
                          {item.title}
                        </h3>
                      </div>

                      <span
                        className={`shrink-0 rounded-full px-2.5 py-1 font-mono text-[10.5px] font-medium ${visual.pillBg} ${visual.pillText}`}
                      >
                        {item.domain}
                      </span>
                    </div>

                    <p className="mt-2.5 pl-12 text-sm leading-relaxed text-[#495057]">
                      {item.summary}
                    </p>
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ExperiencePage() {
  return (
    <section
      aria-label="Experience"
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
              Operational Craft &amp;
              <br />
              Digital Systems
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 text-[16px] font-light leading-[1.55] text-[#343A40] sm:text-[18px] lg:text-[20px]"
            >
              Bridging day-to-day administrative operations with practical CRM
              solutions, structured data annotation, and freelance web systems.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.4 }}
            className="flex shrink-0 items-center gap-2.5 self-start rounded-full border border-[#E6EAEF] bg-white px-4 py-2 lg:self-end"
          >
            <span className="flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-full bg-[#CF6C6E]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#4D7CFE]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#ECB744]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#BF7FF2]" />
            </span>
            <span className="font-mono text-xs text-[#343A40]">
              {EXPERIENCE_DATA.length} Roles · Operations, Data &amp; Freelance
            </span>
          </motion.div>
        </div>

        {/* Experience Role Sections */}
        <div className="mt-10 space-y-14">
          {EXPERIENCE_DATA.map((entry, idx) => (
            <ExperienceRoleBlock key={entry.id} entry={entry} entryIndex={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
