import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Building,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  Coffee,
  ExternalLink,
  ImagePlus,
  Layers,
  Smartphone,
  Sparkles,
  Trophy,
  UserCheck,
  Users,
  Watch,
  X,
} from 'lucide-react';
import {
  PROJECT_FILTERS,
  PROJECTS_DATA,
  ProjectCategory,
  ProjectItem,
} from '../data/projects';
import cityGuestDashboard from '../assets/city-guest-dashboard.jpg';
import cityGuestAdd from '../assets/city-guest-add.jpg';
import cityGuestRecords from '../assets/city-guest-records.jpg';
import cityGuestNotifications from '../assets/city-guest-notifications.jpg';
import mkcAdmissionPortal from '../assets/mkc-admission-portal.jpg';
import mkcAdmissionDashboard from '../assets/mkc-admission-dashboard.png';
import valenciaGalleriaImg from '../assets/valencia-galleria.jpg';

const PROJECT_SCREEN_GALLERIES: Partial<
  Record<
    ProjectItem['mockupType'],
    { id: string; label: string; src: string; darkFrame?: boolean }[]
  >
> = {
  'admission-crm': [
    { id: 'portal', label: 'Role Portal', src: mkcAdmissionPortal },
    { id: 'admissions', label: 'Admissions Dashboard', src: mkcAdmissionDashboard },
  ],
  'city-guest': [
    { id: 'dashboard', label: 'Dashboard', src: cityGuestDashboard, darkFrame: true },
    { id: 'add-guest', label: 'Add Guest', src: cityGuestAdd, darkFrame: true },
    { id: 'records', label: 'Records', src: cityGuestRecords, darkFrame: true },
    { id: 'notifications', label: 'Notifications', src: cityGuestNotifications, darkFrame: true },
  ],
  'valencia-galleria': [
    { id: 'home', label: 'Convention Website', src: valenciaGalleriaImg, darkFrame: true },
  ],
};

function LightProjectMockup({
  type,
  tall = false,
}: {
  type: ProjectItem['mockupType'];
  tall?: boolean;
}) {
  const heightCls = tall ? 'h-[230px] sm:h-[260px]' : 'h-[196px] sm:h-[210px]';

  switch (type) {
    case 'admission-crm':
      return (
        <div
          className={`relative flex ${heightCls} w-full flex-col justify-between overflow-hidden rounded-[16px] border border-[#DDE7E1] bg-[#EEF4F1] p-2.5`}
        >
          <div className="relative h-full w-full overflow-hidden rounded-[11px] border border-[#D4E2DA] bg-white">
            <img
              src={mkcAdmissionPortal}
              alt="MKC Admission CRM Role Portal"
              className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/75 via-black/30 to-transparent px-3 pt-6 pb-2.5">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium text-white">
                <Building className="h-3.5 w-3.5 text-[#6CDE7D]" />
                MKC ADMISSION PORTAL
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[9.5px] text-white backdrop-blur-sm">
                2 Real Screens
              </span>
            </div>
          </div>
        </div>
      );

    case 'city-guest':
      return (
        <div
          className={`relative flex ${heightCls} w-full flex-col justify-between overflow-hidden rounded-[16px] border border-[#DCE3F0] bg-[#14171D] p-2.5`}
        >
          <div className="relative h-full w-full overflow-hidden rounded-[11px] border border-white/10 bg-[#0E1014]">
            <img
              src={cityGuestDashboard}
              alt="City Guest CRM Sub Admin Dashboard"
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/85 via-black/40 to-transparent px-3 pt-6 pb-2.5">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium text-white">
                <Users className="h-3.5 w-3.5 text-[#6CDE7D]" />
                LIVE CITY GUEST CRM
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[9.5px] text-white backdrop-blur-sm">
                <Smartphone className="h-3 w-3 text-[#6CDE7D]" />4 Real Screens
              </span>
            </div>
          </div>
        </div>
      );

    case 'valencia-galleria':
      return (
        <div
          className={`relative flex ${heightCls} w-full flex-col justify-between overflow-hidden rounded-[16px] border border-[#E7DEC8] bg-[#141518] p-2.5`}
        >
          <div className="relative h-full w-full overflow-hidden rounded-[11px] border border-white/10 bg-[#0B0C0E]">
            <img
              src={valenciaGalleriaImg}
              alt="Valencia Galleria Luxury Convention Center Website"
              className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 via-black/35 to-transparent px-3 pt-6 pb-2.5">
              <span className="font-mono text-[10px] font-medium text-[#F5D06B]">
                VALENCIA GALLERIA
              </span>
              <span className="rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[9.5px] text-white backdrop-blur-sm">
                valenciagalleria.com
              </span>
            </div>
          </div>
        </div>
      );

    case 'guest-events':
      return (
        <div
          className={`relative flex ${heightCls} w-full flex-col justify-between overflow-hidden rounded-[16px] border border-[#DFF2F0] bg-[#F2FBFA] p-4`}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium text-[#0E746D]">
              <BarChart3 className="h-3.5 w-3.5" />
              EVENT &amp; GUEST ANALYTICS
            </span>
            <CalendarDays className="h-3.5 w-3.5 text-[#2BC0B4]" />
          </div>
          <div className="flex items-end justify-between gap-2 rounded-[12px] border border-[#DCECEB] bg-white px-4 pt-5 pb-3">
            {[42, 68, 54, 86, 74, 94].map((h, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-1.5">
                <div
                  style={{ height: `${Math.round(h * 0.72)}px` }}
                  className={`w-full rounded-t-md ${
                    i === 5
                      ? 'bg-[#2BC0B4]'
                      : i % 2 === 0
                      ? 'bg-[#2BC0B4]/35'
                      : 'bg-[#2BC0B4]/60'
                  }`}
                />
                <span className="font-mono text-[8.5px] text-[#64748B]">
                  D{i + 1}
                </span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'fest-management':
      return (
        <div
          className={`relative flex ${heightCls} w-full flex-col justify-between overflow-hidden rounded-[16px] border border-[#EDE5FA] bg-[#F8F4FE] p-4`}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium text-[#6D28D9]">
              <Trophy className="h-3.5 w-3.5 text-[#D97706]" />
              MEELAD FEST &amp; SAHITYOTSAV
            </span>
            <ClipboardCheck className="h-3.5 w-3.5 text-[#9333EA]" />
          </div>
          <div className="space-y-2">
            {[
              { code: 'SAH-04', cat: 'Mark Tabulation', pts: '98 pts' },
              { code: 'MLD-12', cat: 'Competition Portal', pts: 'Live' },
              { code: 'SAH-09', cat: 'Contestant Handling', pts: 'Synced' },
            ].map((item) => (
              <div
                key={item.code}
                className="flex items-center justify-between rounded-[10px] border border-[#EAE2F8] bg-white px-3 py-2 text-[11px]"
              >
                <span className="font-mono font-medium text-[#7C3AED]">
                  {item.code}
                </span>
                <span className="text-[#343A40]">{item.cat}</span>
                <span className="rounded-full bg-[#F3E8FF] px-2 py-0.5 font-mono text-[9.5px] font-medium text-[#6D28D9]">
                  {item.pts}
                </span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'poster-frames':
      return (
        <div
          className={`relative flex ${heightCls} w-full items-center justify-between gap-3 overflow-hidden rounded-[16px] border border-[#FCE7F3] bg-[#FDF4F9] p-4`}
        >
          <div className="flex h-full flex-1 flex-col items-center justify-center rounded-[12px] border-2 border-dashed border-[#EC4899]/45 bg-white p-3 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EC4899]/12">
              <ImagePlus className="h-5 w-5 text-[#DB2777]" />
            </div>
            <p className="mt-2 font-display text-xs font-medium text-[#0A0B0E]">
              Custom Photo Frame
            </p>
            <span className="mt-1 rounded-full bg-[#FDF2F8] px-2.5 py-0.5 font-mono text-[9px] text-[#BE185D]">
              Auto Overlay
            </span>
          </div>
          <div className="flex h-full w-[112px] shrink-0 flex-col justify-between rounded-[12px] border border-[#FBCFE8] bg-white p-3">
            <span className="font-mono text-[9px] text-[#BE185D]">EXPORT</span>
            <div className="space-y-1.5">
              <div className="h-2.5 w-full rounded bg-[#FCE7F3]" />
              <div className="h-2.5 w-3/4 rounded bg-[#FBCFE8]" />
            </div>
            <span className="rounded-full bg-[#DB2777] px-2 py-1 text-center text-[9.5px] font-medium text-white">
              Download PNG
            </span>
          </div>
        </div>
      );

    case 'watch-showcase':
      return (
        <div
          className={`relative flex ${heightCls} w-full items-center justify-between gap-4 overflow-hidden rounded-[16px] border border-[#F6ECD6] bg-[#FCF9F1] p-4`}
        >
          <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-full border-2 border-[#D99B1E]/40 bg-white shadow-sm">
            <Watch className="h-11 w-11 text-[#9A6700]" strokeWidth={1.5} />
          </div>
          <div className="flex flex-1 flex-col justify-between space-y-2 rounded-[12px] border border-[#EFE4C8] bg-white p-3.5">
            <span className="font-mono text-[9.5px] uppercase tracking-wider text-[#9A6700]">
              Timepiece Showcase
            </span>
            <p className="font-display text-sm font-medium text-[#0A0B0E]">
              Chronograph Series
            </p>
            <div className="flex items-center justify-between pt-1">
              <span className="font-mono text-[10px] text-[#64748B]">
                Product Catalog
              </span>
              <span className="rounded-full bg-[#FEF3C7] px-2.5 py-0.5 font-mono text-[9.5px] font-medium text-[#92400E]">
                Responsive
              </span>
            </div>
          </div>
        </div>
      );

    case 'hospitality-booking':
      return (
        <div
          className={`relative flex ${heightCls} w-full flex-col justify-between overflow-hidden rounded-[16px] border border-[#F4E3E3] bg-[#FCF5F5] p-4`}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium text-[#B44A4C]">
              <Coffee className="h-3.5 w-3.5" />
              CAFE · RESTAURANT · HOTEL
            </span>
            <span className="rounded-full bg-[#CF6C6E]/15 px-2 py-0.5 font-mono text-[9px] text-[#B44A4C]">
              Hospitality
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-[10px] border border-[#F0DFDF] bg-white p-3">
              <p className="font-mono text-[9px] text-[#B44A4C]">DIGITAL MENU</p>
              <p className="mt-1 font-display text-xs font-medium text-[#0A0B0E]">
                Cafe &amp; Dining
              </p>
              <p className="mt-1 text-[10px] text-[#64748B]">
                QR &amp; Category UI
              </p>
            </div>
            <div className="rounded-[10px] border border-[#DCE5F7] bg-white p-3">
              <p className="font-mono text-[9px] text-[#2554D9]">RESERVATIONS</p>
              <p className="mt-1 font-display text-xs font-medium text-[#0A0B0E]">
                Hotel Booking
              </p>
              <p className="mt-1 text-[10px] text-[#64748B]">
                Room Stay Flow
              </p>
            </div>
          </div>
        </div>
      );
  }
}

function ProjectDetailsModal({
  project,
  onClose,
  onSelectProject,
}: {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (p: ProjectItem) => void;
}) {
  const [screenIdx, setScreenIdx] = useState(0);

  useEffect(() => {
    setScreenIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const idx = project ? PROJECTS_DATA.findIndex((p) => p.id === project.id) : -1;
  const prevProject =
    idx > 0 ? PROJECTS_DATA[idx - 1] : PROJECTS_DATA[PROJECTS_DATA.length - 1];
  const nextProject =
    idx >= 0 && idx < PROJECTS_DATA.length - 1
      ? PROJECTS_DATA[idx + 1]
      : PROJECTS_DATA[0];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-end justify-center bg-black/35 backdrop-blur-sm sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-[28px] border border-[#E6EAEF] bg-[#FDFEFD] shadow-2xl sm:rounded-[28px]"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-[#EDF0F4] bg-white px-6 py-4 sm:px-8">
              <div className="flex items-center gap-2.5">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: project.accentHex }}
                />
                <span className="font-mono text-xs font-medium tracking-wider text-[#343A40]">
                  PROJECT {project.number} · {project.subtitle}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#F2F4F7] text-[#0A0B0E] transition-colors hover:bg-[#E5E8EE]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8 sm:py-8">
              <h2
                id="project-modal-title"
                className="font-display text-2xl font-medium tracking-tight text-[#0A0B0E] sm:text-3xl"
              >
                {project.title}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#495057] sm:text-base">
                {project.overview}
              </p>

              <div className="mt-6">
                {(() => {
                  const gallery = PROJECT_SCREEN_GALLERIES[project.mockupType];
                  if (!gallery) {
                    return <LightProjectMockup type={project.mockupType} tall />;
                  }
                  const activeScreen = gallery[screenIdx] ?? gallery[0];
                  return (
                    <div className="space-y-3">
                      <div
                        className={`overflow-hidden rounded-[18px] border p-2 sm:p-3 ${
                          activeScreen.darkFrame
                            ? 'border-[#DCE3F0] bg-[#14171D]'
                            : 'border-[#E2E8F0] bg-[#F5F7FA]'
                        }`}
                      >
                        <img
                          src={activeScreen.src}
                          alt={`${project.title} — ${activeScreen.label}`}
                          className="aspect-[16/10] w-full rounded-[12px] object-cover object-top"
                        />
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        {gallery.map((screen, idx) => {
                          const active = idx === screenIdx;
                          return (
                            <button
                              key={screen.id}
                              type="button"
                              onClick={() => setScreenIdx(idx)}
                              className={`cursor-pointer overflow-hidden rounded-full px-3.5 py-1.5 font-mono text-xs transition-all ${
                                active
                                  ? 'bg-[#0A0B0E] text-white shadow-sm'
                                  : 'border border-[#E5E8EE] bg-white text-[#495057] hover:border-[#0A0B0E]/40 hover:text-[#0A0B0E]'
                              }`}
                            >
                              {screen.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })()}
              </div>

              {/* Problem & Solution */}
              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-[18px] border border-[#E6EAEF] bg-white p-5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#6E7480]">
                    Problem Addressed
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#343A40]">
                    {project.problem}
                  </p>
                </div>
                <div className="rounded-[18px] border border-[#E6EAEF] bg-white p-5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#15803D]">
                    Solution Built
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#343A40]">
                    {project.solution}
                  </p>
                </div>
              </div>

              {/* Key Features & Contribution */}
              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-12">
                <div className="rounded-[18px] border border-[#E6EAEF] bg-white p-5 md:col-span-7">
                  <div className="flex items-center gap-2 font-display text-sm font-medium text-[#0A0B0E]">
                    <Layers className="h-4 w-4 text-[#16A34A]" />
                    <span>Key Capabilities</span>
                  </div>
                  <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {project.keyFeatures.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#495057]"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#16A34A]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-[18px] border border-[#E6EAEF] bg-white p-5 md:col-span-5">
                  <div className="flex items-center gap-2 font-display text-sm font-medium text-[#0A0B0E]">
                    <UserCheck className="h-4 w-4 text-[#4D7CFE]" />
                    <span>My Contribution</span>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#495057]">
                    {project.contribution}
                  </p>
                </div>
              </div>

              {/* Stack & Live Links */}
              <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[#EDF0F4] pt-5 sm:flex-row sm:items-center">
                <div className="flex flex-wrap items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5 text-[#16A34A]" />
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-[#F3F5F8] px-3 py-1 font-mono text-[11px] text-[#343A40]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {project.links.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {project.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#0A0B0E] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#16A34A]"
                      >
                        <span>{link.label}</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Footer Prev/Next */}
            <div className="flex items-center justify-between border-t border-[#EDF0F4] bg-white px-6 py-3.5 sm:px-8">
              <button
                type="button"
                onClick={() => onSelectProject(prevProject)}
                className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#495057] transition-colors hover:text-[#0A0B0E]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>{prevProject.title}</span>
              </button>
              <button
                type="button"
                onClick={() => onSelectProject(nextProject)}
                className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#0A0B0E] transition-colors hover:text-[#16A34A]"
              >
                <span>{nextProject.title}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectCategory>(
    'All'
  );
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const visibleProjects =
    activeFilter === 'All'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.filterGroup === activeFilter);

  return (
    <section
      aria-label="Projects"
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
              Selected Works &amp;
              <br />
              Digital Solutions
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 text-[16px] font-light leading-[1.55] text-[#343A40] sm:text-[18px] lg:text-[20px]"
            >
              Real-world CRM systems, festival &amp; event platforms, creative
              poster tools, and hospitality websites built for practical impact.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.4 }}
            className="flex shrink-0 items-center gap-3 self-start rounded-full border border-[#E6EAEF] bg-white px-4 py-2 lg:self-end"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[#6CDE7D]" />
            <span className="font-mono text-xs text-[#343A40]">
              {visibleProjects.length} {visibleProjects.length === 1 ? 'Project' : 'Projects'} · Production &amp; Freelance
            </span>
          </motion.div>
        </div>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-8 flex flex-wrap gap-2"
        >
          {PROJECT_FILTERS.map((category) => {
            const active = activeFilter === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(category)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-all duration-200 sm:text-sm ${
                  active
                    ? 'bg-[#0A0B0E] text-white shadow-sm'
                    : 'border border-[#E5E8EE] bg-white text-[#495057] hover:border-[#0A0B0E]/30 hover:text-[#0A0B0E]'
                }`}
              >
                {category === 'All' ? 'All Projects' : category}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {visibleProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: Math.min(idx * 0.05, 0.3),
                duration: 0.42,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col justify-between rounded-[24px] border border-[#E6EAEF] bg-white p-5 transition-all duration-200 hover:border-[#6CDE7D]/75 hover:shadow-[0_14px_36px_rgba(10,11,14,0.06)] sm:p-6"
            >
              <div>
                {/* Interactive Light Mockup */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Open case study for ${project.title}`}
                  className="block w-full cursor-pointer text-left transition-transform duration-300 group-hover:-translate-y-0.5"
                >
                  <LightProjectMockup type={project.mockupType} />
                </button>

                {/* Header Row */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-medium"
                    style={{
                      backgroundColor: `${project.accentHex}16`,
                      color: project.accentHex,
                    }}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: project.accentHex }}
                    />
                    {project.number} · {project.subtitle}
                  </span>

                  <span className="font-mono text-[11px] text-[#8C939E]">
                    {project.filterGroup}
                  </span>
                </div>

                {/* Title & Summary */}
                <h2 className="mt-3 font-display text-[1.35rem] font-medium tracking-tight text-[#0A0B0E] sm:text-[1.5rem]">
                  {project.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#495057]">
                  {project.shortDescription}
                </p>

                {/* Tags */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-[#F5F7FA] px-2.5 py-1 font-mono text-[11px] text-[#495057]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#F0F2F5] pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#0A0B0E] transition-colors hover:text-[#15803D]"
                >
                  <span>View Case Study</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                {project.links.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2">
                    {project.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-[#E5E8EE] bg-[#FAFBFD] px-3 py-1 text-[11px] font-medium text-[#343A40] transition-colors hover:border-[#0A0B0E]/40 hover:text-[#0A0B0E]"
                      >
                        <span>{link.label}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Case Study Light Modal */}
      <ProjectDetailsModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={(proj) => setSelectedProject(proj)}
      />
    </section>
  );
}
