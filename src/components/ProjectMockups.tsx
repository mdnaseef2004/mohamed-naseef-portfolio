import {
  BarChart3,
  Building,
  CalendarDays,
  Check,
  ClipboardList,
  Globe,
  Mail,
  MessageSquare,
  Phone,
  Search,
  Smartphone,
  Users,
} from 'lucide-react';
import { ProjectItem } from '../data/projects';

interface ProjectMockupProps {
  type: ProjectItem['mockupType'];
  compact?: boolean;
}

export function ProjectMockup({ type, compact = false }: ProjectMockupProps) {
  switch (type) {
    case 'admission-crm':
      return <AdmissionCrmMockup compact={compact} />;
    case 'city-guest':
      return <CityGuestMockup compact={compact} />;
    case 'valencia-galleria':
      return <ValenciaGalleriaMockup compact={compact} />;
    case 'guest-events':
      return <GuestEventsMockup compact={compact} />;
  }
}

function BrowserChrome({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-between border-b border-[#F5F6F8]/10 bg-[#0D0F13] px-4 py-2.5">
      <div className="flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#F5F6F8]/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#F5F6F8]/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#F5F6F8]/20" />
      </div>
      <div className="rounded-md border border-[#F5F6F8]/8 bg-[#151A24] px-3 py-0.5 font-mono text-[10px] text-[#969BA5]">
        {title}
      </div>
      <div className="h-2 w-8 rounded-full bg-[#F5F6F8]/10" />
    </div>
  );
}

function AdmissionCrmMockup({ compact }: { compact: boolean }) {
  const rows = [
    { id: 'ADM-01', student: 'Applicant Record A', unit: 'Campus Wing A', stage: 'Follow-up' },
    { id: 'ADM-02', student: 'Applicant Record B', unit: 'Campus Wing B', stage: 'Assigned' },
    { id: 'ADM-03', student: 'Applicant Record C', unit: 'Central Desk', stage: 'Verified' },
  ];

  return (
    <div className="overflow-hidden rounded-xl border border-[#F5F6F8]/12 bg-[#101114] shadow-2xl">
      <BrowserChrome title="MKC Admission CRM — Admin Workspace" />
      <div className={`grid grid-cols-12 ${compact ? 'min-h-[260px]' : 'min-h-[320px]'}`}>
        {/* Sidebar */}
        <div className="col-span-4 hidden border-r border-[#F5F6F8]/8 bg-[#12151C] p-4 sm:block">
          <div className="flex items-center gap-2 font-display text-xs font-semibold text-[#F5F6F8]">
            <Building className="h-3.5 w-3.5 text-[#4D7CFE]" />
            <span>Institution Access</span>
          </div>
          <div className="mt-4 space-y-1.5">
            {[
              'Admission Overview',
              'Student Records',
              'Institution Assignment',
              'Follow-up Queue',
              'CRM Reports',
            ].map((item, idx) => (
              <div
                key={item}
                className={`rounded-lg px-2.5 py-2 text-[11px] font-medium ${
                  idx === 1
                    ? 'bg-[#4D7CFE]/15 text-[#F5F6F8] ring-1 ring-[#4D7CFE]/40'
                    : 'text-[#969BA5]'
                }`}
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Main Workspace */}
        <div className="col-span-12 p-4 sm:col-span-8 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#4D7CFE]">
                Centralized Records
              </p>
              <h4 className="font-display text-sm font-semibold text-[#F5F6F8]">
                Admission Pipeline &amp; Tracking
              </h4>
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-lg border border-[#F5F6F8]/10 bg-[#151A24] px-2.5 py-1 text-[10px] text-[#969BA5]">
              <Search className="h-3 w-3" />
              <span>Filter by institution</span>
            </div>
          </div>

          {/* Pipeline Status Strip */}
          <div className="mt-4 grid grid-cols-3 gap-2">
            {[
              { label: 'Student Intake', tag: 'Centralized' },
              { label: 'Institution Routing', tag: 'Role-Scoped' },
              { label: 'Follow-up Log', tag: 'Active Queue' },
            ].map((card) => (
              <div
                key={card.label}
                className="rounded-lg border border-[#F5F6F8]/8 bg-[#151A24]/80 p-2.5"
              >
                <p className="text-[10px] text-[#969BA5]">{card.label}</p>
                <p className="mt-1 font-mono text-[10px] font-medium text-[#F5F6F8]">
                  {card.tag}
                </p>
              </div>
            ))}
          </div>

          {/* Records Table */}
          <div className="mt-4 overflow-hidden rounded-lg border border-[#F5F6F8]/10 bg-[#151A24]/50">
            <div className="grid grid-cols-12 border-b border-[#F5F6F8]/8 px-3 py-2 font-mono text-[9px] uppercase tracking-wider text-[#969BA5]">
              <span className="col-span-3">ID</span>
              <span className="col-span-4">Record</span>
              <span className="col-span-3">Institution</span>
              <span className="col-span-2 text-right">Status</span>
            </div>
            <div className="divide-y divide-[#F5F6F8]/6">
              {rows.map((r) => (
                <div
                  key={r.id}
                  className="grid grid-cols-12 items-center px-3 py-2.5 text-[11px]"
                >
                  <span className="col-span-3 font-mono text-[#4D7CFE]">{r.id}</span>
                  <span className="col-span-4 truncate text-[#F5F6F8]">{r.student}</span>
                  <span className="col-span-3 truncate text-[#969BA5]">{r.unit}</span>
                  <span className="col-span-2 text-right">
                    <span className="inline-block rounded-full bg-[#4D7CFE]/15 px-2 py-0.5 font-mono text-[9px] text-[#F5F6F8]">
                      {r.stage}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CityGuestMockup({ compact }: { compact: boolean }) {
  return (
    <div className="overflow-hidden rounded-xl border border-[#F5F6F8]/12 bg-[#101114] p-4 shadow-2xl sm:p-5">
      <div className={`grid grid-cols-1 items-center gap-4 sm:grid-cols-12 ${compact ? 'min-h-[260px]' : 'min-h-[320px]'}`}>
        {/* Web / Operations Dashboard Side */}
        <div className="rounded-xl border border-[#F5F6F8]/10 bg-[#151A24] p-4 sm:col-span-7">
          <div className="flex items-center justify-between border-b border-[#F5F6F8]/10 pb-3">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-[#4D7CFE]" />
              <span className="font-display text-xs font-semibold text-[#F5F6F8]">
                City Guest Operations Desk
              </span>
            </div>
            <span className="rounded-full bg-[#4D7CFE]/15 px-2 py-0.5 font-mono text-[9px] text-[#4D7CFE]">
              Web + Mobile
            </span>
          </div>

          <div className="mt-3.5 space-y-2.5">
            {[
              {
                title: 'Guest Relationship Workflows',
                sub: 'Arrival coordination & guest profile tracking',
              },
              {
                title: 'Facility Operations Alignment',
                sub: 'Room, hospitality & schedule readiness',
              },
              {
                title: 'Digital Team Coordination',
                sub: 'Shared operational visibility across staff',
              },
            ].map((block, i) => (
              <div
                key={block.title}
                className="flex items-start justify-between rounded-lg border border-[#F5F6F8]/8 bg-[#101114] p-3"
              >
                <div>
                  <p className="text-xs font-medium text-[#F5F6F8]">{block.title}</p>
                  <p className="mt-0.5 text-[10px] text-[#969BA5]">{block.sub}</p>
                </div>
                <span className="font-mono text-[10px] text-[#4D7CFE]">
                  0{i + 1}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile App Frame Side */}
        <div className="flex justify-center sm:col-span-5">
          <div className="w-full max-w-[210px] rounded-[26px] border-2 border-[#F5F6F8]/18 bg-[#0B0D11] p-3 shadow-xl">
            <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-[#F5F6F8]/15" />
            <div className="rounded-2xl border border-[#F5F6F8]/8 bg-[#151A24] p-3.5">
              <div className="flex items-center justify-between">
                <span className="font-display text-xs font-bold text-[#F5F6F8]">
                  City Guest
                </span>
                <Smartphone className="h-3.5 w-3.5 text-[#4D7CFE]" />
              </div>
              <p className="mt-1 font-mono text-[9px] text-[#969BA5]">
                Android &amp; Web App
              </p>

              <div className="mt-3 space-y-2">
                {['Guest Directory', 'Visit Schedule', 'Facility Requests'].map(
                  (tab, idx) => (
                    <div
                      key={tab}
                      className="flex items-center justify-between rounded-lg bg-[#101114] px-2.5 py-2"
                    >
                      <span className="text-[10px] text-[#F5F6F8]">{tab}</span>
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          idx === 0 ? 'bg-[#4D7CFE]' : 'bg-[#969BA5]/50'
                        }`}
                      />
                    </div>
                  )
                )}
              </div>

              <div className="mt-3 rounded-lg bg-[#4D7CFE] px-3 py-1.5 text-center text-[10px] font-medium text-white">
                Coordinate Visit
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ValenciaGalleriaMockup({ compact }: { compact: boolean }) {
  return (
    <div className="overflow-hidden rounded-xl border border-[#F5F6F8]/12 bg-[#101114] shadow-2xl">
      <BrowserChrome title="Valencia Galleria — Enquiry & Contact Support" />
      <div className={`p-5 sm:p-6 ${compact ? 'min-h-[260px]' : 'min-h-[320px]'}`}>
        {/* Mini Editorial Site Header */}
        <div className="flex items-center justify-between border-b border-[#F5F6F8]/10 pb-3">
          <span className="font-display text-xs font-bold tracking-[0.16em] text-[#F5F6F8]">
            VALENCIA GALLERIA
          </span>
          <div className="flex items-center gap-3 text-[10px] text-[#969BA5]">
            <span>Overview</span>
            <span className="text-[#4D7CFE]">Enquiry</span>
            <span>Support</span>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-12">
          {/* Editorial Copy */}
          <div className="sm:col-span-6">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#4D7CFE]">
              Customer Support Portal
            </span>
            <h4 className="mt-2 font-display text-lg font-bold leading-snug text-[#F5F6F8]">
              Structured Enquiries &amp; Direct Communication.
            </h4>
            <p className="mt-2 text-xs leading-relaxed text-[#969BA5]">
              Designed to keep customer questions organized, accessible, and easy
              to follow up on.
            </p>

            <div className="mt-4 space-y-2">
              <div className="flex items-center gap-2 text-[11px] text-[#F5F6F8]/85">
                <Phone className="h-3.5 w-3.5 text-[#4D7CFE]" />
                <span>Direct contact pathways</span>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-[#F5F6F8]/85">
                <Mail className="h-3.5 w-3.5 text-[#4D7CFE]" />
                <span>Categorized enquiry records</span>
              </div>
            </div>
          </div>

          {/* Enquiry Form Preview */}
          <div className="rounded-xl border border-[#F5F6F8]/10 bg-[#151A24] p-4 sm:col-span-6">
            <div className="flex items-center gap-2 text-xs font-medium text-[#F5F6F8]">
              <MessageSquare className="h-3.5 w-3.5 text-[#4D7CFE]" />
              <span>Submit an Enquiry</span>
            </div>
            <div className="mt-3 space-y-2">
              <div className="rounded-md border border-[#F5F6F8]/8 bg-[#101114] px-3 py-2 text-[10px] text-[#969BA5]">
                Customer Name &amp; Contact
              </div>
              <div className="rounded-md border border-[#F5F6F8]/8 bg-[#101114] px-3 py-2 text-[10px] text-[#969BA5]">
                Enquiry Category
              </div>
              <div className="h-12 rounded-md border border-[#F5F6F8]/8 bg-[#101114] px-3 py-2 text-[10px] text-[#969BA5]">
                Message details...
              </div>
              <div className="rounded-md bg-[#4D7CFE] py-1.5 text-center text-[10px] font-medium text-white">
                Log Enquiry
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function GuestEventsMockup({ compact }: { compact: boolean }) {
  const bars = [42, 68, 54, 82, 64, 90, 74];
  return (
    <div className="overflow-hidden rounded-xl border border-[#F5F6F8]/12 bg-[#101114] shadow-2xl">
      <BrowserChrome title="Guest Relation & Event Handling Platform" />
      <div className={`p-5 sm:p-6 ${compact ? 'min-h-[260px]' : 'min-h-[320px]'}`}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
          {/* Analytics & Activity Visual */}
          <div className="rounded-xl border border-[#F5F6F8]/10 bg-[#151A24] p-4 sm:col-span-7">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-[#4D7CFE]" />
                <span className="font-display text-xs font-semibold text-[#F5F6F8]">
                  Event Operations &amp; Analytics
                </span>
              </div>
              <span className="font-mono text-[10px] text-[#969BA5]">
                Data Capture
              </span>
            </div>

            {/* Clean Geometric Bar Chart */}
            <div className="mt-5 flex h-28 items-end justify-between gap-2 rounded-lg border border-[#F5F6F8]/8 bg-[#101114] px-4 pt-4 pb-3">
              {bars.map((height, idx) => (
                <div key={idx} className="flex flex-1 flex-col items-center gap-1.5">
                  <div
                    style={{ height: `${height}%` }}
                    className={`w-full rounded-t-sm ${
                      idx === 5 ? 'bg-[#4D7CFE]' : 'bg-[#F5F6F8]/20'
                    }`}
                  />
                  <span className="font-mono text-[8px] text-[#969BA5]">
                    D{idx + 1}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-3 flex items-center justify-between text-[10px] text-[#969BA5]">
              <span>Structured event participation &amp; intake logs</span>
              <Globe className="h-3.5 w-3.5 text-[#4D7CFE]" />
            </div>
          </div>

          {/* Coordination & Data Collection */}
          <div className="flex flex-col justify-between gap-3 sm:col-span-5">
            <div className="rounded-xl border border-[#F5F6F8]/10 bg-[#151A24] p-4">
              <div className="flex items-center gap-2 font-display text-xs font-semibold text-[#F5F6F8]">
                <CalendarDays className="h-3.5 w-3.5 text-[#4D7CFE]" />
                <span>Event Coordination</span>
              </div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-[#969BA5]">
                Aligned schedules, guest handling desks, and operational roles.
              </p>
            </div>

            <div className="rounded-xl border border-[#F5F6F8]/10 bg-[#151A24] p-4">
              <div className="flex items-center gap-2 font-display text-xs font-semibold text-[#F5F6F8]">
                <ClipboardList className="h-3.5 w-3.5 text-[#4D7CFE]" />
                <span>Data Collection</span>
              </div>
              <div className="mt-2.5 space-y-1.5">
                {['Guest Registration', 'Feedback Capture', 'Operational Summary'].map(
                  (item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-[11px] text-[#F5F6F8]/85"
                    >
                      <Check className="h-3 w-3 text-[#4D7CFE]" />
                      <span>{item}</span>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
