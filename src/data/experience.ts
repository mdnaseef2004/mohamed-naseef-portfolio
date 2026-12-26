export interface ResponsibilityItem {
  id: string;
  title: string;
  domain:
    | 'CRM & Platforms'
    | 'Operations & Data'
    | 'Process & Support'
    | 'Client Websites'
    | 'Hospitality & Booking'
    | 'Event Platforms'
    | 'Data & Scoring Systems'
    | 'Creative Web Tools';
  summary: string;
}

export interface ExperienceEntry {
  id: string;
  organization: string;
  location?: string;
  role: string;
  duration: string;
  period?: string;
  illustration: 'operations' | 'annotation' | 'freelance' | 'events';
  description: string;
  responsibilities: ResponsibilityItem[];
}

export const EXPERIENCE_DATA: ExperienceEntry[] = [
  {
    id: 'mkc',
    organization: 'Markaz Knowledge City',
    location: 'Kozhikode, Kerala',
    role: 'Office Admin cum Developer / Digital Operations',
    duration: '1 Year Experience',
    illustration: 'operations',
    description:
      'Working at the intersection of administrative operations and technology, supporting digital platforms, developing CRM-based solutions, and improving organizational workflows.',
    responsibilities: [
      {
        id: 'crm-dev',
        title: 'CRM development and management',
        domain: 'CRM & Platforms',
        summary:
          'Building, maintaining, and adapting internal CRM tools to structure operational records and daily workflows.',
      },
      {
        id: 'admission-dig',
        title: 'Admission process digitalization',
        domain: 'CRM & Platforms',
        summary:
          'Transitioning manual student intake and tracking steps into centralized digital admission workflows.',
      },
      {
        id: 'guest-platform',
        title: 'Guest relationship platform development and support',
        domain: 'CRM & Platforms',
        summary:
          'Supporting the City Guest platform to streamline guest coordination, facility alignment, and operational visibility.',
      },
      {
        id: 'web-support',
        title: 'Website and application support',
        domain: 'CRM & Platforms',
        summary:
          'Assisting with web platform updates, enquiry interfaces, and day-to-day application reliability.',
      },
      {
        id: 'digital-ops',
        title: 'Digital operations management',
        domain: 'Operations & Data',
        summary:
          'Coordinating digital systems across teams so administrative tasks run consistently and transparently.',
      },
      {
        id: 'data-mgmt',
        title: 'Data management and reporting',
        domain: 'Operations & Data',
        summary:
          'Organizing structured datasets, maintaining clean institutional records, and preparing operational summaries.',
      },
      {
        id: 'crm-reports',
        title: 'CRM report generation',
        domain: 'Operations & Data',
        summary:
          'Extracting and formatting CRM insights to support follow-ups, tracking, and administrative visibility.',
      },
      {
        id: 'meetings',
        title: 'Meeting coordination and documentation',
        domain: 'Process & Support',
        summary:
          'Organizing operational meetings and maintaining clear, actionable documentation across stakeholders.',
      },
      {
        id: 'process-imp',
        title: 'Administrative process improvement',
        domain: 'Process & Support',
        summary:
          'Identifying repetitive manual steps and redesigning them into simpler, organized digital processes.',
      },
      {
        id: 'tech-support',
        title: 'Technical support and digital workflow management',
        domain: 'Process & Support',
        summary:
          'Providing hands-on technical troubleshooting and workflow guidance for staff using digital tools.',
      },
    ],
  },
  {
    id: 'data-annotation',
    organization: 'Data Handling & Annotation Work',
    role: 'Data Entry cum Data Annotation',
    duration: '6 Months',
    period: 'Feb 2025 – Aug 2025',
    illustration: 'annotation',
    description:
      'Handled structured datasets, high-accuracy data entry, and systematic annotation workflows over six months — ensuring clean labeling, consistency, and verified records.',
    responsibilities: [
      {
        id: 'data-entry',
        title: 'Structured data entry & validation',
        domain: 'Operations & Data',
        summary:
          'Accurately entering, structuring, and cross-checking high-volume records across spreadsheets and digital systems.',
      },
      {
        id: 'data-annotation',
        title: 'Dataset labeling & annotation',
        domain: 'Operations & Data',
        summary:
          'Annotating, tagging, and categorizing data items consistently according to defined guidelines and schemas.',
      },
      {
        id: 'data-cleaning',
        title: 'Data handling & quality review',
        domain: 'Process & Support',
        summary:
          'Spotting missing values, fixing formatting discrepancies, and maintaining clean, reliable datasets.',
      },
      {
        id: 'batch-delivery',
        title: 'Batch organization & turnaround tracking',
        domain: 'Process & Support',
        summary:
          'Managing daily data batches methodically to keep records accurate, traceable, and delivered on schedule.',
      },
    ],
  },
  {
    id: 'freelance-web',
    organization: 'Freelance Web Projects',
    role: 'Freelance Web Developer',
    duration: 'Freelancer Works',
    illustration: 'freelance',
    description:
      'Designed and built responsive client websites tailored to retail and hospitality — spanning watch showcase websites, digital cafe menus, restaurant sites, and hotel booking flows.',
    responsibilities: [
      {
        id: 'watch-websites',
        title: 'Watch-related showcase websites',
        domain: 'Client Websites',
        summary:
          'Built crisp product showcase pages with clean visual hierarchy, timepiece collection views, and mobile-responsive browsing.',
      },
      {
        id: 'cafe-menu',
        title: 'Cafe menu web experiences',
        domain: 'Hospitality & Booking',
        summary:
          'Created fast, scannable digital cafe menus structured by category and pricing for effortless mobile ordering and discovery.',
      },
      {
        id: 'restaurant-web',
        title: 'Restaurant websites',
        domain: 'Hospitality & Booking',
        summary:
          'Developed hospitality-focused restaurant sites presenting signature dishes, dining atmosphere, location details, and enquiry flows.',
      },
      {
        id: 'hotel-booking',
        title: 'Hotel booking platforms',
        domain: 'Hospitality & Booking',
        summary:
          'Designed structured room showcase and booking enquiry interfaces that streamline guest reservations and stay planning.',
      },
    ],
  },
  {
    id: 'freelance-events',
    organization: 'Freelance Event Management Systems',
    role: 'Event Systems & Web Developer',
    duration: 'Freelancer Works',
    illustration: 'events',
    description:
      'Built custom event management, scoring, data handling, and interactive media web tools tailored for cultural and literary fests.',
    responsibilities: [
      {
        id: 'meelad-fest',
        title: 'Meelad Fest competition site',
        domain: 'Event Platforms',
        summary:
          'Developed a dedicated fest competition platform organizing event schedules, participant visibility, and smooth digital coordination.',
      },
      {
        id: 'sahityotsav-marks',
        title: 'Sahityotsav mark, data entry & handling systems',
        domain: 'Data & Scoring Systems',
        summary:
          'Built structured mark entry and participant data handling systems to manage competition scoring, tabulation, and reliable fest records.',
      },
      {
        id: 'poster-frame-sites',
        title: 'Poster generation & frame adding sites',
        domain: 'Creative Web Tools',
        summary:
          'Created browser-based poster generators and custom photo-frame overlay sites enabling instant promotional graphics for attendees and teams.',
      },
    ],
  },
];
