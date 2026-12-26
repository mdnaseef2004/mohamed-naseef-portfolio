import { SkillIconName } from '../data/skills';

/** Colored vector tech & brand icons matched to each skill item */
export function SkillBrandIcon({ name }: { name: SkillIconName }) {
  switch (name) {
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <path
            d="M11.9 2C8.6 2 8.8 3.4 8.8 3.4v1.5h3.2v.5H7.5S5 5.1 5 8.5c0 3.4 2.2 3.3 2.2 3.3h1.3V10s-.1-2.2 2.2-2.2h3.6s2 0 2-1.9V3.9S16.6 2 11.9 2Zm-1.7 1.1a.6.6 0 1 1 0 1.2.6.6 0 0 1 0-1.2Z"
            fill="#3776AB"
          />
          <path
            d="M12.1 22c3.3 0 3.1-1.4 3.1-1.4v-1.5H12v-.5h4.5s2.5.3 2.5-3.1c0-3.4-2.2-3.3-2.2-3.3h-1.3V14s.1 2.2-2.2 2.2H9.7s-2 0-2 1.9v2S7.4 22 12.1 22Zm1.7-1.1a.6.6 0 1 1 0-1.2.6.6 0 0 1 0 1.2Z"
            fill="#FFD43B"
          />
        </svg>
      );

    case 'react':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#087EA4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#087EA4" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke="#087EA4"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke="#087EA4"
            strokeWidth="1.4"
          />
        </svg>
      );

    case 'sql':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7" ry="2.8" fill="#6366F1" fillOpacity="0.22" stroke="#4F46E5" strokeWidth="1.6" />
          <path d="M5 6v6c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V6" stroke="#4F46E5" strokeWidth="1.6" />
          <path d="M5 12v5.5C5 19.05 8.13 20.3 12 20.3s7-1.25 7-2.8V12" stroke="#4F46E5" strokeWidth="1.6" />
        </svg>
      );

    case 'java':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <path
            d="M10.5 3.2c1.2 1-.6 2.1.3 3.3M13.8 2.8c1.1 1.1-.6 2.3.4 3.5"
            stroke="#EA580C"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M6.5 9.5h9.5v4.2a4.75 4.75 0 0 1-9.5 0V9.5Z"
            fill="#F97316"
            fillOpacity="0.16"
            stroke="#EA580C"
            strokeWidth="1.6"
          />
          <path d="M16 10.5h1.6a1.9 1.9 0 0 1 0 3.8H16" stroke="#EA580C" strokeWidth="1.6" />
          <path d="M5.5 20.2c2.2.8 9.8.8 12.2 0" stroke="#2563EB" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'html':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <path d="M4.2 3.5h15.6l-1.4 15L12 20.8l-6.4-2.3-1.4-15Z" fill="#E34F26" fillOpacity="0.14" stroke="#E34F26" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M10 9.8 7.6 12 10 14.2M14 9.8l2.4 2.2L14 14.2" stroke="#E34F26" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'css':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="7" height="7" rx="2" fill="#A855F7" fillOpacity="0.22" stroke="#9333EA" strokeWidth="1.5" />
          <circle cx="16.5" cy="7.5" r="3.5" fill="#EC4899" fillOpacity="0.22" stroke="#DB2777" strokeWidth="1.5" />
          <rect x="4" y="13" width="16" height="7" rx="2.5" fill="#3B82F6" fillOpacity="0.18" stroke="#2563EB" strokeWidth="1.5" />
        </svg>
      );

    case 'api':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <circle cx="6" cy="12" r="2.6" fill="#10B981" fillOpacity="0.2" stroke="#059669" strokeWidth="1.6" />
          <circle cx="18" cy="7" r="2.4" fill="#6366F1" fillOpacity="0.2" stroke="#4F46E5" strokeWidth="1.6" />
          <circle cx="18" cy="17" r="2.4" fill="#6366F1" fillOpacity="0.2" stroke="#4F46E5" strokeWidth="1.6" />
          <path d="M8.5 11.1 15.6 7.9M8.5 12.9l7.1 3.2" stroke="#334155" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'web':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <rect x="3.2" y="4.5" width="17.6" height="15" rx="3" fill="#0EA5E9" fillOpacity="0.14" stroke="#0284C7" strokeWidth="1.6" />
          <path d="M3.5 9h17" stroke="#0284C7" strokeWidth="1.5" />
          <circle cx="6.2" cy="6.8" r=".8" fill="#EF4444" />
          <circle cx="8.6" cy="6.8" r=".8" fill="#F59E0B" />
          <circle cx="11" cy="6.8" r=".8" fill="#10B981" />
          <path d="M8.5 13h7M8.5 15.8h4.5" stroke="#0284C7" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'ai-dev':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <rect x="5" y="5" width="14" height="14" rx="4" fill="#8B5CF6" fillOpacity="0.16" stroke="#7C3AED" strokeWidth="1.6" />
          <path d="M12 8.2 13.1 11l2.8 1.1-2.8 1.1L12 16l-1.1-2.8L8.1 12l2.8-1.1L12 8.2Z" fill="#7C3AED" />
          <path d="M9 2.5V5M15 2.5V5M9 19v2.5M15 19v2.5" stroke="#7C3AED" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'ai-tools':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <path
            d="M11 3.5 12.9 8.6 18 10.5l-5.1 1.9L11 17.5l-1.9-5.1L4 10.5l5.1-1.9L11 3.5Z"
            fill="#A855F7"
            fillOpacity="0.22"
            stroke="#9333EA"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M18.2 14.5 19 16.6l2.1.8-2.1.8-.8 2.1-.8-2.1-2.1-.8 2.1-.8.8-2.1Z"
            fill="#10B981"
          />
        </svg>
      );

    case 'automation':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <rect x="3.5" y="4.5" width="6.5" height="6.5" rx="1.8" fill="#14B8A6" fillOpacity="0.22" stroke="#0D9488" strokeWidth="1.5" />
          <rect x="14" y="13" width="6.5" height="6.5" rx="1.8" fill="#8B5CF6" fillOpacity="0.22" stroke="#7C3AED" strokeWidth="1.5" />
          <path d="M10 7.7h3.8a2.5 2.5 0 0 1 2.5 2.5V13" stroke="#0F172A" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M6.8 11v2.8a2.5 2.5 0 0 0 2.5 2.5H14" stroke="#0D9488" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'process':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <path d="M4 16.5 9.5 11l3.5 3.5L19.5 8" stroke="#7C3AED" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 8h4v4" stroke="#7C3AED" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="9.5" cy="11" r="1.7" fill="#F59E0B" />
          <circle cx="13" cy="14.5" r="1.7" fill="#10B981" />
        </svg>
      );

    case 'vibe':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <path d="M4.5 19.5 14 10" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" />
          <path d="m14 10 2.5-2.5" stroke="#16A34A" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M16.5 4.2V6M20.2 8h-1.8M11 4.8l1.2 1.2M19.5 12.2 18.2 11" stroke="#22C55E" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'bi':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <rect x="4" y="13" width="3.6" height="7" rx="1" fill="#F59E0B" />
          <rect x="10.2" y="9" width="3.6" height="11" rx="1" fill="#EAB308" />
          <rect x="16.4" y="4" width="3.6" height="16" rx="1" fill="#CA8A04" />
        </svg>
      );

    case 'git':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <circle cx="7" cy="6" r="2.2" fill="#F05032" fillOpacity="0.22" stroke="#F05032" strokeWidth="1.6" />
          <circle cx="7" cy="18" r="2.2" fill="#F05032" fillOpacity="0.22" stroke="#F05032" strokeWidth="1.6" />
          <circle cx="17" cy="9" r="2.2" fill="#F05032" fillOpacity="0.22" stroke="#F05032" strokeWidth="1.6" />
          <path d="M7 8.2v7.6M7 13.5c4.2 0 10-1 10-2.3" stroke="#F05032" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'vscode':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <path
            d="M16.5 3.6 9.1 10.6 5.4 7.8 3.8 8.9v6.2l1.6 1.1 3.7-2.8 7.4 7 3.7-1.8V5.4l-3.7-1.8Z"
            fill="#007ACC"
            fillOpacity="0.18"
            stroke="#007ACC"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M16.5 8.5v7" stroke="#007ACC" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'crm':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <circle cx="9.2" cy="8.5" r="2.8" fill="#CF6C6E" fillOpacity="0.22" stroke="#B94A4D" strokeWidth="1.5" />
          <path d="M4.2 18.2c0-2.5 2.2-4.2 5-4.2s5 1.7 5 4.2" stroke="#B94A4D" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="16.8" cy="10" r="2.1" fill="#4D7CFE" fillOpacity="0.22" stroke="#3B66E0" strokeWidth="1.4" />
          <path d="M15.8 14.5c2 .3 3.7 1.6 3.7 3.7" stroke="#3B66E0" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case 'data':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <rect x="4" y="4.5" width="16" height="15" rx="2.5" fill="#4D7CFE" fillOpacity="0.14" stroke="#3B66E0" strokeWidth="1.5" />
          <path d="M4 9.5h16M10 9.5v10" stroke="#3B66E0" strokeWidth="1.5" />
        </svg>
      );

    case 'excel':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <rect x="4.5" y="4" width="15" height="16" rx="2.5" fill="#107C41" fillOpacity="0.16" stroke="#107C41" strokeWidth="1.5" />
          <path d="m9.2 9.2 5.6 5.6M14.8 9.2l-5.6 5.6" stroke="#107C41" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'office':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <path
            d="M5 6.8 13.5 3.8 19 5.5v13L13.5 20.2 5 17.5l8.5 1V6.8l-5.2 1.5v7.5L5 17.5V6.8Z"
            fill="#D83B01"
            fillOpacity="0.2"
            stroke="#D83B01"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'reporting':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <path d="M6.5 3.8h7.8L18 7.5v12.7H6.5V3.8Z" fill="#2BC0B4" fillOpacity="0.16" stroke="#0E746D" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M9.5 16.2v-3M12.2 16.2V11M14.9 16.2v-4.2" stroke="#0E746D" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case 'support':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <path d="M5.5 13v-1.2a6.5 6.5 0 0 1 13 0V13" stroke="#0E746D" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="3.8" y="12.2" width="3.4" height="5.5" rx="1.4" fill="#2BC0B4" fillOpacity="0.24" stroke="#0E746D" strokeWidth="1.5" />
          <rect x="16.8" y="12.2" width="3.4" height="5.5" rx="1.4" fill="#2BC0B4" fillOpacity="0.24" stroke="#0E746D" strokeWidth="1.5" />
          <path d="M18 17.7c0 1.4-1.8 2.3-4.5 2.3" stroke="#0E746D" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
  }
}
