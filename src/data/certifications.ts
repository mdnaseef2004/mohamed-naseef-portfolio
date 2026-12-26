export type CertificationCategory =
  | 'Data & AI'
  | 'Software & Systems'
  | 'Leadership & Agility'
  | 'Design';

export type CertificationKind =
  | 'Professional Certificate'
  | 'Specialization'
  | 'Course'
  | 'Guided Project';

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  instructor?: string;
  date: string;
  kind: CertificationKind;
  category: CertificationCategory;
  verifyUrl: string;
  courses?: string[];
}

export const CERTIFICATION_CATEGORIES: ('All' | CertificationCategory)[] = [
  'All',
  'Data & AI',
  'Software & Systems',
  'Leadership & Agility',
  'Design',
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'WGR41D3I5BIP',
    title: 'People & Soft Skills: Essential for Professional Success',
    issuer: 'IBM',
    instructor: 'Antonio Cangiano',
    date: 'Aug 28, 2025',
    kind: 'Specialization',
    category: 'Leadership & Agility',
    verifyUrl: 'https://coursera.org/verify/specialization/WGR41D3I5BIP',
    courses: [
      'Collaborate Effectively for Professional Success',
      'Present with Purpose: Create/Deliver Effective Presentations',
      'Delivering Quality Work with Agility',
      'Solving Problems with Creative and Critical Thinking',
      'Developing Interpersonal Skills',
      'People and Soft Skills Assessment',
    ],
  },
  {
    id: 'GP3CZIZ5P9XV',
    title: 'Deep Learning',
    issuer: 'Illinois Tech',
    instructor: 'Gady Agam',
    date: 'Aug 28, 2025',
    kind: 'Course',
    category: 'Data & AI',
    verifyUrl: 'https://coursera.org/verify/GP3CZIZ5P9XV',
  },
  {
    id: 'DAVSW02HMPO2',
    title: 'Learn UI Design',
    issuer: 'Scrimba',
    instructor: 'Per Harald Borgen',
    date: 'Aug 28, 2025',
    kind: 'Course',
    category: 'Design',
    verifyUrl: 'https://coursera.org/verify/DAVSW02HMPO2',
  },
  {
    id: 'IV2U1S1I72KY',
    title: 'Solving Problems with Creative and Critical Thinking',
    issuer: 'IBM',
    instructor: 'Antonio Cangiano',
    date: 'Aug 28, 2025',
    kind: 'Course',
    category: 'Leadership & Agility',
    verifyUrl: 'https://coursera.org/verify/IV2U1S1I72KY',
  },
  {
    id: 'ECJDS7C2OYCS',
    title: 'Delivering Quality Work with Agility',
    issuer: 'IBM',
    instructor: 'Antonio Cangiano',
    date: 'Aug 26, 2025',
    kind: 'Course',
    category: 'Leadership & Agility',
    verifyUrl: 'https://coursera.org/verify/ECJDS7C2OYCS',
  },
  {
    id: 'GOMFQZ9LV93N',
    title: 'Present with Purpose: Create/Deliver Effective Presentations',
    issuer: 'IBM',
    instructor: 'Antonio Cangiano',
    date: 'Aug 26, 2025',
    kind: 'Course',
    category: 'Leadership & Agility',
    verifyUrl: 'https://coursera.org/verify/GOMFQZ9LV93N',
  },
  {
    id: 'NM2ABFIZKTPV',
    title: 'Collaborate Effectively for Professional Success',
    issuer: 'IBM',
    instructor: 'Antonio Cangiano',
    date: 'Aug 26, 2025',
    kind: 'Course',
    category: 'Leadership & Agility',
    verifyUrl: 'https://coursera.org/verify/NM2ABFIZKTPV',
  },
  {
    id: '18EYJPKX3XCG',
    title: 'Strategic Leadership and Management',
    issuer: 'Coursera',
    instructor: 'Gregory Northcraft, Deepak Somaya, Joe Mahoney & Huseyin Leblebici',
    date: 'May 20, 2025',
    kind: 'Specialization',
    category: 'Leadership & Agility',
    verifyUrl: 'https://coursera.org/verify/specialization/18EYJPKX3XCG',
    courses: [
      'Leading Teams: Developing as a Leader',
      'Leading Teams: Building Effective Team Cultures',
      'Designing the Organization',
      'Managing the Organization',
      'Business Strategy',
      'Corporate Strategy',
      'Strategic Leadership and Management Capstone',
    ],
  },
  {
    id: 'LXLACGQZPLDX',
    title: 'Microsoft Power BI Data Analyst',
    issuer: 'Microsoft',
    date: 'May 15, 2025',
    kind: 'Professional Certificate',
    category: 'Data & AI',
    verifyUrl: 'https://coursera.org/verify/professional-cert/LXLACGQZPLDX',
    courses: [
      'Preparing Data for Analysis with Microsoft Excel',
      'Harnessing the Power of Data with Power BI',
      'Extract, Transform and Load Data in Power BI',
      'Data Modeling in Power BI',
      'Data Analysis and Visualization with Power BI',
      'Creative Designing in Power BI',
      'Deploy and Maintain Power BI Assets and Capstone project',
      'Microsoft PL-300 Exam Preparation and Practice',
    ],
  },
  {
    id: 'F1CZ0QKJJ9K7',
    title: 'Simple Linear Regression for the Absolute Beginner',
    issuer: 'Coursera',
    instructor: 'Dr. Ryan Ahmed',
    date: 'Apr 9, 2025',
    kind: 'Guided Project',
    category: 'Data & AI',
    verifyUrl: 'https://coursera.org/verify/F1CZ0QKJJ9K7',
  },
  {
    id: '6EMH40WUN00M',
    title: 'Probability & Statistics for Machine Learning & Data Science',
    issuer: 'DeepLearning.AI',
    instructor: 'Luis Serrano',
    date: 'Feb 20, 2025',
    kind: 'Course',
    category: 'Data & AI',
    verifyUrl: 'https://coursera.org/verify/6EMH40WUN00M',
  },
  {
    id: 'QEPEZ87RCCBM',
    title: 'Introduction to Contemporary Operating Systems and Hardware 1b',
    issuer: 'Illinois Tech',
    instructor: 'Kevin Vaccaro',
    date: 'Jun 25, 2024',
    kind: 'Course',
    category: 'Software & Systems',
    verifyUrl: 'https://coursera.org/verify/QEPEZ87RCCBM',
  },
  {
    id: 'UGLL74PE86BE',
    title: 'Fundamentals of Java Programming',
    issuer: 'Board Infinity',
    instructor: 'Abhay Gupta',
    date: 'Jun 12, 2024',
    kind: 'Course',
    category: 'Software & Systems',
    verifyUrl: 'https://coursera.org/verify/UGLL74PE86BE',
  },
  {
    id: '78ZH4PP9K5AM',
    title: 'Introduction to Relational Database and SQL',
    issuer: 'Coursera',
    date: 'Jun 12, 2024',
    kind: 'Guided Project',
    category: 'Software & Systems',
    verifyUrl: 'https://coursera.org/verify/78ZH4PP9K5AM',
  },
  {
    id: 'DBUNR4BNYGYU',
    title: 'Foundations of Computer Science',
    issuer: 'LearnQuest',
    date: 'Dec 10, 2023',
    kind: 'Course',
    category: 'Software & Systems',
    verifyUrl: 'https://coursera.org/verify/DBUNR4BNYGYU',
  },
];
