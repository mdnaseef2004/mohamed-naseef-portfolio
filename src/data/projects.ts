export type ProjectCategory =
  | 'CRM & Operations'
  | 'Event & Media Tech'
  | 'Hospitality & Client Web';

export interface ProjectLink {
  label: string;
  url: string;
  type: 'web' | 'android';
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  filterGroup: ProjectCategory;
  accentHex: string;
  shortDescription: string;
  overview: string;
  problem: string;
  solution: string;
  contribution: string;
  keyFeatures: string[];
  technologies: string[];
  links: ProjectLink[];
  mockupType:
    | 'admission-crm'
    | 'city-guest'
    | 'valencia-galleria'
    | 'guest-events'
    | 'fest-management'
    | 'poster-frames'
    | 'watch-showcase'
    | 'hospitality-booking';
}

export const PROJECT_FILTERS: ('All' | ProjectCategory)[] = [
  'All',
  'CRM & Operations',
  'Event & Media Tech',
  'Hospitality & Client Web',
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'mkc-admission-crm',
    number: '01',
    title: 'MKC Admission CRM',
    subtitle: 'Admission Management System',
    filterGroup: 'CRM & Operations',
    accentHex: '#16A34A',
    shortDescription:
      'A digital admission management solution built to organize student information, admission workflows, and institution-level administration.',
    overview:
      'MKC Admission CRM centralizes student admission records, follow-up pipelines, and institution-level administration inside a structured digital workspace—replacing fragmented spreadsheets and manual intake tracking.',
    problem:
      'Managing student applications across multiple institutions manually leads to scattered records, delayed follow-ups, and limited visibility for administrative teams.',
    solution:
      'A centralized admission CRM interface with structured student intake records, institution assignment, role-scoped access, and live follow-up tracking.',
    contribution:
      'Led CRM development support, admission workflow digitalization, institution routing structure, record validation, and operational CRM reporting.',
    keyFeatures: [
      'Role-Based Portals (Admission, Institution, Super Admin)',
      'Live Search by Student, MKC ID, Course & Place',
      'Status Filtering (All, Completed, Processing, Denied)',
      'One-Click Call Institution & Admin Actions',
      'Application Edit, Hide, Update Status & Export',
    ],
    technologies: ['CRM Architecture', 'Web Application', 'Relational Data', 'Digital Workflows'],
    links: [
      {
        label: 'Open Live Portal',
        url: 'https://mkc-admission-management-system.vercel.app/#/portal',
        type: 'web',
      },
    ],
    mockupType: 'admission-crm',
  },
  {
    id: 'city-guest-crm',
    number: '02',
    title: 'City Guest CRM',
    subtitle: 'Guest Relationship Management System',
    filterGroup: 'CRM & Operations',
    accentHex: '#4D7CFE',
    shortDescription:
      'A cross-platform guest relationship platform connecting Android mobile access and web operations for facility coordination.',
    overview:
      'City Guest CRM unifies guest onboarding, facility coordination, and team updates across both a published Google Play Android app and a responsive Vercel-hosted web portal.',
    problem:
      'Coordinating incoming visitors, hospitality readiness, and multiple operations staff requires real-time shared updates that manual logs cannot maintain.',
    solution:
      'An integrated guest management platform combining mobile accessibility with centralized guest directories, visit scheduling, and staff coordination views.',
    contribution:
      'Contributed to platform development and maintenance, guest workflow structuring, data organization, and daily team technical support.',
    keyFeatures: [
      'Sub-Admin Dashboard & Analytics',
      'Guest Visit Intake & Photo Capture',
      'Filterable & Swipeable Guest Records',
      'Task Assignments & Notifications Centre',
      'Donation & Monthly Summary Tracking',
    ],
    technologies: ['Web Platform', 'Android App', 'Guest CRM', 'Operational API'],
    links: [
      {
        label: 'Open Web App',
        url: 'https://city-guest.vercel.app/',
        type: 'web',
      },
      {
        label: 'Google Play Store',
        url: 'https://play.google.com/store/apps/details?id=com.markazknowledgecity.cityguest',
        type: 'android',
      },
    ],
    mockupType: 'city-guest',
  },
  {
    id: 'valencia-galleria',
    number: '03',
    title: 'Valencia Galleria',
    subtitle: 'Luxury Convention Center Website',
    filterGroup: 'CRM & Operations',
    accentHex: '#D99B1E',
    shortDescription:
      'Official convention center website showcasing architectural spaces, halls, VIP visits, infrastructure, and direct enquiry booking.',
    overview:
      'Valencia Galleria is the web presence for a grand luxury convention center—presenting event halls, architectural infrastructure, VIP visit highlights, services, location details, and streamlined enquiry contact flows.',
    problem:
      'Prospective event organizers and guests needed an intuitive way to explore hall capacities, facilities, and location details before submitting event enquiries.',
    solution:
      'An editorial convention showcase featuring sections for Halls, Infrastructure, VIP Visits, Services, and Location paired with direct Enquire Now and WhatsApp contact triggers.',
    contribution:
      'Supported web interface development, structured showcase sections, and enquiry/contact support integration.',
    keyFeatures: [
      'Convention Halls & Spaces Showcase',
      'Infrastructure & VIP Visits Highlights',
      'Services & Location Navigation',
      'Direct Enquire Now & WhatsApp Contact',
    ],
    technologies: ['Web Development', 'HTML & CSS', 'Responsive UI', 'Enquiry Integration'],
    links: [
      {
        label: 'Visit Website',
        url: 'https://www.valenciagalleria.com',
        type: 'web',
      },
    ],
    mockupType: 'valencia-galleria',
  },
  {
    id: 'guest-relation-event-website',
    number: '04',
    title: 'Guest Relation & Event Handling',
    subtitle: 'Event Operations & Analytics Platform',
    filterGroup: 'CRM & Operations',
    accentHex: '#2BC0B4',
    shortDescription:
      'A digital platform developed to support guest coordination, event handling, structured data collection, and analytics.',
    overview:
      'An operations-oriented web platform built to coordinate institutional events, manage guest communication workflows, capture structured registration data, and surface reporting insights.',
    problem:
      'Tracking event guests, schedules, and post-event feedback manually obscures attendance metrics and slows operational reporting.',
    solution:
      'A unified event operations workspace connecting structured registration intake forms, coordination rosters, and visual summary analytics.',
    contribution:
      'Managed data collection structuring, guest relation alignment, coordination tracking, and operational analytics support.',
    keyFeatures: [
      'Event & guest coordination',
      'Structured data intake forms',
      'Attendance & response analytics',
      'Operational reporting workspace',
    ],
    technologies: ['Web Platform', 'Data Collection', 'Operational Analytics', 'UI Design'],
    links: [],
    mockupType: 'guest-events',
  },
  {
    id: 'fest-management-systems',
    number: '05',
    title: 'Meelad Fest & Sahityotsav Systems',
    subtitle: 'Competition, Mark Entry & Handling Suite',
    filterGroup: 'Event & Media Tech',
    accentHex: '#9333EA',
    shortDescription:
      'Freelance event competition sites plus dedicated Sahityotsav mark entry, contestant data handling, and scoring systems.',
    overview:
      'Purpose-built competition management websites and backend tabulation workflows engineered for Meelad Fest and Sahityotsav cultural events—handling contestant data, judge marks, and category standings reliably.',
    problem:
      'Cultural fests with dozens of events and categories struggle with slow paper-based score sheets, data entry delays, and error-prone point tabulation.',
    solution:
      'Clean web interfaces for competition discovery paired with structured mark-entry and data-handling workflows for fast, accurate result tabulation.',
    contribution:
      'Designed and built the Meelad Fest competition showcase and engineered the Sahityotsav mark entry, verification, and data handling system end-to-end.',
    keyFeatures: [
      'Meelad Fest competition showcase',
      'Sahityotsav mark & score entry',
      'Participant & category data handling',
      'Accurate tabulation & validation',
    ],
    technologies: ['Event Web Apps', 'Mark Entry System', 'Data Handling', 'Responsive UI'],
    links: [],
    mockupType: 'fest-management',
  },
  {
    id: 'poster-frame-sites',
    number: '06',
    title: 'Poster Generator & Photo Frame Sites',
    subtitle: 'Interactive Campaign & Media Tools',
    filterGroup: 'Event & Media Tech',
    accentHex: '#EC4899',
    shortDescription:
      'Browser-based campaign poster generation and custom photo-frame overlay websites built for effortless event branding.',
    overview:
      'Interactive web utilities allowing participants, teams, and event organizers to upload photos, fit them inside custom branded frames or poster templates, and export ready-to-share promotional graphics directly from any browser.',
    problem:
      'Creating individualized event posters manually via design software for hundreds of participants creates massive bottlenecks for media teams.',
    solution:
      'Self-service web frame-adding and poster generator apps where users pick templates, adjust portraits or names, and download crisp shareable images instantly.',
    contribution:
      'Developed the full client-side frame overlay workflow, mobile-friendly upload controls, and instant graphic export experience.',
    keyFeatures: [
      'Custom photo frame overlays',
      'Instant poster generation flow',
      'Mobile camera & gallery upload',
      'One-click high-res image export',
    ],
    technologies: ['Web App', 'Interactive Canvas', 'Responsive UI', 'Media Automation'],
    links: [],
    mockupType: 'poster-frames',
  },
  {
    id: 'watch-showcase-websites',
    number: '07',
    title: 'Watch Collection Showcase Sites',
    subtitle: 'Freelance Retail & Product Web Design',
    filterGroup: 'Hospitality & Client Web',
    accentHex: '#D99B1E',
    shortDescription:
      'Sleek product-focused websites tailored for watch collections—highlighting timepiece details, series browsing, and direct buyer enquiries.',
    overview:
      'Editorial product showcase websites crafted for watch brands and stores, putting visual craft, dial specifications, and smooth collection filtering front and center across desktop and mobile.',
    problem:
      'Generic templates hide timepiece details behind cluttered layouts, reducing shopper trust and enquiry conversion.',
    solution:
      'Crisp showcase websites featuring high-contrast product cards, quick model comparisons, and direct WhatsApp/enquiry actions.',
    contribution:
      'Designed layout typography, collection browsing views, product specification blocks, and responsive mobile tuning.',
    keyFeatures: [
      'Editorial timepiece hero layouts',
      'Category & collection filtering',
      'Clean mobile product cards',
      'Direct buyer enquiry integration',
    ],
    technologies: ['React / Web', 'Editorial UI', 'Product Catalog', 'Responsive CSS'],
    links: [],
    mockupType: 'watch-showcase',
  },
  {
    id: 'cafe-restaurant-hotel-booking',
    number: '08',
    title: 'Cafe Menu, Restaurant & Hotel Booking',
    subtitle: 'Hospitality Digital Menus & Reservations',
    filterGroup: 'Hospitality & Client Web',
    accentHex: '#CF6C6E',
    shortDescription:
      'Freelance hospitality suite spanning scannable digital cafe menus, full restaurant websites, and structured hotel room booking platforms.',
    overview:
      'A collection of custom hospitality web solutions—from fast mobile QR cafe menus and brand-led restaurant sites to clear room availability & booking flows for hotels and stays.',
    problem:
      'Outdated PDFs and slow reservation forms create friction for guests trying to view menu prices, restaurant timings, or room booking options on mobile.',
    solution:
      'Lightweight, appetizing hospitality websites featuring instant category-based menu browsing, dining showcase sections, and guided stay/table reservation flows.',
    contribution:
      'Built custom UI layouts across cafe menus, restaurant landing experiences, and hotel room booking & enquiry modules.',
    keyFeatures: [
      'Digital cafe menu browsing',
      'Restaurant dining showcase UI',
      'Hotel room & stay booking flows',
      'Mobile-first speed & enquiry CTA',
    ],
    technologies: ['Web Development', 'Menu & Catalog UI', 'Booking Workflows', 'Mobile-First'],
    links: [],
    mockupType: 'hospitality-booking',
  },
];
