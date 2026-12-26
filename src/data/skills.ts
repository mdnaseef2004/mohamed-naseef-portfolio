export type SkillIconName =
  | 'python'
  | 'react'
  | 'sql'
  | 'java'
  | 'html'
  | 'css'
  | 'api'
  | 'web'
  | 'ai-dev'
  | 'ai-tools'
  | 'automation'
  | 'process'
  | 'vibe'
  | 'bi'
  | 'git'
  | 'vscode'
  | 'crm'
  | 'data'
  | 'excel'
  | 'office'
  | 'reporting'
  | 'support';

export interface SkillItem {
  name: string;
  icon: SkillIconName;
  context: string;
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  shortLabel: string;
  subtitle: string;
  items: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'development',
    index: '01',
    title: 'Development & Programming',
    shortLabel: 'Development',
    subtitle: 'Foundational languages, modern web UIs, and connected APIs.',
    items: [
      { name: 'Python', icon: 'python', context: 'Scripting, data tasks & backend logic' },
      { name: 'React', icon: 'react', context: 'Component-driven web interfaces' },
      { name: 'SQL', icon: 'sql', context: 'Structured queries & relational data' },
      { name: 'Java', icon: 'java', context: 'Object-oriented programming fundamentals' },
      { name: 'HTML & CSS', icon: 'html', context: 'Semantic markup & responsive layouts' },
      { name: 'API Integration', icon: 'api', context: 'Connecting services & automated data flows' },
      { name: 'Web Development', icon: 'web', context: 'End-to-end application & UI delivery' },
    ],
  },
  {
    id: 'ai-automation',
    index: '02',
    title: 'AI & Automation',
    shortLabel: 'AI & Automation',
    subtitle: 'Modern AI-assisted engineering and practical workflow transformation.',
    items: [
      {
        name: 'AI-Assisted Development',
        icon: 'ai-dev',
        context: 'Accelerating prototyping, debugging & delivery',
      },
      {
        name: 'AI-Powered Tools',
        icon: 'ai-tools',
        context: 'Applying intelligent tools to daily operations',
      },
      {
        name: 'Workflow Automation',
        icon: 'automation',
        context: 'Reducing repetitive manual handoffs',
      },
      {
        name: 'Digital Process Improvement',
        icon: 'process',
        context: 'Turning paper/manual steps into digital flows',
      },
      {
        name: 'Vibe Coding',
        icon: 'vibe',
        context: 'Rapid iterative building with AI coding workflows',
      },
    ],
  },
  {
    id: 'data-tools',
    index: '03',
    title: 'Data, BI & Developer Tools',
    shortLabel: 'Data & Tools',
    subtitle: 'Analytics modeling, relational storage, and daily engineering tooling.',
    items: [
      {
        name: 'Microsoft Power BI',
        icon: 'bi',
        context: 'Star-schema modeling, DAX & visual dashboards',
      },
      {
        name: 'Database Management',
        icon: 'data',
        context: 'Schema structure, clean records & query tuning',
      },
      {
        name: 'Git & GitHub',
        icon: 'git',
        context: 'Version control, branching & code collaboration',
      },
      {
        name: 'VS Code',
        icon: 'vscode',
        context: 'Daily IDE workspace, debugging & extensions',
      },
      {
        name: 'UI Design',
        icon: 'css',
        context: 'Visual hierarchy, spacing & usable interfaces',
      },
    ],
  },
  {
    id: 'digital-operations',
    index: '04',
    title: 'CRM & Digital Operations',
    shortLabel: 'Operations',
    subtitle: 'Operational rigor, CRM administration, and cross-team technical support.',
    items: [
      { name: 'CRM Management', icon: 'crm', context: 'Admission & guest workflows, records & follow-ups' },
      { name: 'Microsoft Excel', icon: 'excel', context: 'Data prep, structured tracking & summaries' },
      { name: 'Microsoft Office', icon: 'office', context: 'Operational documentation & presentations' },
      {
        name: 'Reporting & Documentation',
        icon: 'reporting',
        context: 'CRM reports & clear process records',
      },
      {
        name: 'Technical & System Support',
        icon: 'support',
        context: 'Troubleshooting & departmental platform continuity',
      },
    ],
  },
];

export const CORE_COMPETENCIES: string[] = [
  'Problem Solving',
  'Analytical Thinking',
  'Technical Support',
  'Process Improvement',
  'Cross-Team Coordination',
  'Agile Delivery',
];
