/** Minimalist editorial vector illustrations for Skills & Experience sections */
export function DisciplineIllustration({ categoryId }: { categoryId: string }) {
  switch (categoryId) {
    case 'development':
      return (
        <svg
          viewBox="0 0 280 156"
          className="h-auto w-full max-w-[270px] select-none"
          fill="none"
          aria-hidden="true"
        >
          <ellipse cx="140" cy="140" rx="112" ry="10" fill="#BF7FF2" fillOpacity="0.14" />
          {/* Code Window Card */}
          <rect x="38" y="18" width="184" height="112" rx="14" fill="#FFFFFF" stroke="#D7DCE5" strokeWidth="1.5" />
          <path d="M38 42h184" stroke="#EDF0F5" strokeWidth="1.4" />
          <circle cx="56" cy="30" r="3" fill="#CF6C6E" />
          <circle cx="67" cy="30" r="3" fill="#ECB744" />
          <circle cx="78" cy="30" r="3" fill="#6CDE7D" />
          {/* Syntax lines */}
          <rect x="56" y="56" width="54" height="8" rx="4" fill="#7C3AED" fillOpacity="0.28" />
          <rect x="116" y="56" width="76" height="8" rx="4" fill="#4D7CFE" fillOpacity="0.22" />
          <rect x="68" y="74" width="92" height="8" rx="4" fill="#E2E8F0" />
          <rect x="68" y="92" width="64" height="8" rx="4" fill="#2BC0B4" fillOpacity="0.32" />
          <rect x="138" y="92" width="44" height="8" rx="4" fill="#ECB744" fillOpacity="0.35" />
          {/* Floating React badge */}
          <rect x="190" y="64" width="66" height="54" rx="12" fill="#FAF8FF" stroke="#BF7FF2" strokeWidth="1.4" />
          <circle cx="223" cy="91" r="4" fill="#087EA4" />
          <ellipse cx="223" cy="91" rx="17" ry="6.5" stroke="#087EA4" strokeWidth="1.4" />
          <ellipse cx="223" cy="91" rx="17" ry="6.5" transform="rotate(60 223 91)" stroke="#087EA4" strokeWidth="1.4" />
          <ellipse cx="223" cy="91" rx="17" ry="6.5" transform="rotate(120 223 91)" stroke="#087EA4" strokeWidth="1.4" />
        </svg>
      );

    case 'ai-automation':
      return (
        <svg
          viewBox="0 0 280 156"
          className="h-auto w-full max-w-[270px] select-none"
          fill="none"
          aria-hidden="true"
        >
          <ellipse cx="140" cy="140" rx="112" ry="10" fill="#BF7FF2" fillOpacity="0.14" />
          {/* Connected Workflow Flow */}
          <path d="M78 78C104 42 128 42 140 78" stroke="#BF7FF2" strokeWidth="1.8" strokeDasharray="4 3" />
          <path d="M140 78C152 114 178 114 206 78" stroke="#2BC0B4" strokeWidth="1.8" strokeDasharray="4 3" />
          {/* Left trigger node */}
          <rect x="30" y="54" width="56" height="48" rx="12" fill="#FFFFFF" stroke="#D7DCE5" strokeWidth="1.5" />
          <rect x="42" y="68" width="32" height="6" rx="3" fill="#4D7CFE" fillOpacity="0.35" />
          <rect x="42" y="80" width="22" height="6" rx="3" fill="#E2E8F0" />
          {/* Center AI Spark Core */}
          <circle cx="140" cy="78" r="30" fill="#F5EEFF" stroke="#BF7FF2" strokeWidth="1.6" />
          <path
            d="M140 58 144.8 71.2 158 76l-13.2 4.8L140 94l-4.8-13.2L122 76l13.2-4.8L140 58Z"
            fill="#7C3AED"
            fillOpacity="0.82"
          />
          {/* Right automated output node */}
          <rect x="194" y="54" width="56" height="48" rx="12" fill="#FFFFFF" stroke="#6CDE7D" strokeWidth="1.5" />
          <circle cx="222" cy="78" r="10" fill="#6CDE7D" fillOpacity="0.24" />
          <path d="m217.5 78 3 3 6-6" stroke="#15803D" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'data-tools':
      return (
        <svg
          viewBox="0 0 280 156"
          className="h-auto w-full max-w-[270px] select-none"
          fill="none"
          aria-hidden="true"
        >
          <ellipse cx="140" cy="140" rx="112" ry="10" fill="#ECB744" fillOpacity="0.16" />
          {/* Analytics Dashboard Card */}
          <rect x="34" y="22" width="144" height="106" rx="14" fill="#FFFFFF" stroke="#D7DCE5" strokeWidth="1.5" />
          <rect x="52" y="38" width="58" height="7" rx="3.5" fill="#CBD5E1" />
          <rect x="52" y="84" width="18" height="28" rx="4" fill="#ECB744" />
          <rect x="78" y="68" width="18" height="44" rx="4" fill="#4D7CFE" />
          <rect x="104" y="54" width="18" height="58" rx="4" fill="#BF7FF2" />
          <rect x="130" y="76" width="18" height="36" rx="4" fill="#2BC0B4" />
          {/* Relational DB & Git Overlay */}
          <rect x="164" y="42" width="84" height="84" rx="14" fill="#FAFBFD" stroke="#D7DCE5" strokeWidth="1.5" />
          <ellipse cx="206" cy="64" rx="22" ry="7.5" fill="#4D7CFE" fillOpacity="0.22" stroke="#3B66E0" strokeWidth="1.5" />
          <path d="M184 64v19c0 4.1 9.8 7.5 22 7.5s22-3.4 22-7.5V64" stroke="#3B66E0" strokeWidth="1.5" />
          <path d="M184 83v18c0 4.1 9.8 7.5 22 7.5s22-3.4 22-7.5V83" stroke="#3B66E0" strokeWidth="1.5" />
        </svg>
      );

    case 'digital-operations':
    default:
      return (
        <svg
          viewBox="0 0 280 156"
          className="h-auto w-full max-w-[270px] select-none"
          fill="none"
          aria-hidden="true"
        >
          <ellipse cx="140" cy="140" rx="112" ry="10" fill="#CF6C6E" fillOpacity="0.14" />
          {/* Back CRM Record */}
          <rect x="78" y="20" width="166" height="94" rx="14" fill="#FAFBFD" stroke="#D7DCE5" strokeWidth="1.4" />
          <rect x="96" y="38" width="70" height="7" rx="3.5" fill="#CBD5E1" />
          <rect x="96" y="53" width="110" height="7" rx="3.5" fill="#E2E8F0" />
          {/* Front Active Profile Card */}
          <rect x="34" y="42" width="174" height="88" rx="14" fill="#FFFFFF" stroke="#CF6C6E" strokeOpacity="0.55" strokeWidth="1.5" />
          <circle cx="64" cy="76" r="16" fill="#CF6C6E" fillOpacity="0.16" />
          <circle cx="64" cy="72" r="5.5" fill="#B94A4D" />
          <path d="M54 87c2.4-3.6 7.6-5.2 10-5.2s7.6 1.6 10 5.2" stroke="#B94A4D" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="92" y="62" width="74" height="8" rx="4" fill="#0A0B0E" fillOpacity="0.78" />
          <rect x="92" y="77" width="96" height="7" rx="3.5" fill="#CBD5E1" />
          <rect x="92" y="92" width="54" height="16" rx="8" fill="#6CDE7D" fillOpacity="0.22" />
          <circle cx="104" cy="100" r="3" fill="#16A34A" />
          <rect x="112" y="97.5" width="24" height="5" rx="2.5" fill="#166534" fillOpacity="0.7" />
        </svg>
      );
  }
}

export function ExperienceHubIllustration() {
  return (
    <svg
      viewBox="0 0 320 132"
      className="h-auto w-full select-none"
      fill="none"
      aria-hidden="true"
    >
      <rect x="10" y="14" width="186" height="104" rx="14" fill="#FAFBFD" stroke="#E2E8F0" strokeWidth="1.4" />
      <rect x="26" y="30" width="66" height="7" rx="3.5" fill="#CF6C6E" fillOpacity="0.45" />
      <rect x="26" y="45" width="114" height="7" rx="3.5" fill="#CBD5E1" />
      <rect x="26" y="66" width="52" height="36" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
      <rect x="36" y="78" width="32" height="5" rx="2.5" fill="#4D7CFE" fillOpacity="0.4" />
      <rect x="36" y="88" width="22" height="5" rx="2.5" fill="#CBD5E1" />
      <rect x="86" y="66" width="52" height="36" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
      <rect x="96" y="78" width="32" height="5" rx="2.5" fill="#6CDE7D" fillOpacity="0.55" />
      <rect x="96" y="88" width="24" height="5" rx="2.5" fill="#CBD5E1" />
      <rect x="146" y="66" width="36" height="36" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
      <circle cx="164" cy="84" r="9" fill="#ECB744" fillOpacity="0.28" />
      <path d="m160.5 84 2.4 2.4 4.8-4.8" stroke="#B45309" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />

      {/* Right floating connection chip */}
      <rect x="212" y="28" width="98" height="76" rx="14" fill="#FFFFFF" stroke="#CF6C6E" strokeOpacity="0.48" strokeWidth="1.4" />
      <circle cx="242" cy="56" r="10" fill="#CF6C6E" fillOpacity="0.18" />
      <circle cx="242" cy="56" r="4" fill="#B94A4D" />
      <rect x="260" y="51" width="34" height="6" rx="3" fill="#CBD5E1" />
      <rect x="260" y="62" width="24" height="5" rx="2.5" fill="#E2E8F0" />
      <rect x="228" y="79" width="66" height="12" rx="6" fill="#2BC0B4" fillOpacity="0.18" />
      <rect x="236" y="83" width="44" height="4" rx="2" fill="#0E746D" fillOpacity="0.65" />
    </svg>
  );
}

export function DataAnnotationIllustration() {
  return (
    <svg
      viewBox="0 0 320 132"
      className="h-auto w-full select-none"
      fill="none"
      aria-hidden="true"
    >
      {/* Structured Spreadsheet / Dataset Frame */}
      <rect x="12" y="14" width="194" height="104" rx="14" fill="#FAFBFD" stroke="#E2E8F0" strokeWidth="1.4" />
      <path d="M12 40h194" stroke="#E8ECF2" strokeWidth="1.3" />
      <rect x="26" y="24" width="44" height="6" rx="3" fill="#4D7CFE" fillOpacity="0.4" />
      <rect x="80" y="24" width="46" height="6" rx="3" fill="#BF7FF2" fillOpacity="0.4" />
      <rect x="138" y="24" width="48" height="6" rx="3" fill="#2BC0B4" fillOpacity="0.4" />

      {/* Annotated Data Rows */}
      <rect x="24" y="52" width="170" height="22" rx="7" fill="#FFFFFF" stroke="#E6EAEF" />
      <rect x="34" y="60" width="48" height="5" rx="2.5" fill="#CBD5E1" />
      <rect x="92" y="57" width="44" height="12" rx="6" fill="#CF6C6E" fillOpacity="0.16" />
      <rect x="100" y="61" width="28" height="4" rx="2" fill="#B94A4D" fillOpacity="0.7" />
      <circle cx="178" cy="63" r="5.5" fill="#6CDE7D" fillOpacity="0.28" />
      <path d="m175.5 63 1.7 1.7 3.4-3.4" stroke="#15803D" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />

      <rect x="24" y="82" width="170" height="22" rx="7" fill="#FFFFFF" stroke="#E6EAEF" />
      <rect x="34" y="90" width="56" height="5" rx="2.5" fill="#CBD5E1" />
      <rect x="100" y="87" width="40" height="12" rx="6" fill="#4D7CFE" fillOpacity="0.15" />
      <rect x="107" y="91" width="26" height="4" rx="2" fill="#3B66E0" fillOpacity="0.7" />
      <circle cx="178" cy="93" r="5.5" fill="#6CDE7D" fillOpacity="0.28" />
      <path d="m175.5 93 1.7 1.7 3.4-3.4" stroke="#15803D" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />

      {/* Right Annotation Tagging Card */}
      <rect x="218" y="26" width="90" height="80" rx="14" fill="#FFFFFF" stroke="#CF6C6E" strokeOpacity="0.48" strokeWidth="1.4" />
      <rect x="232" y="42" width="62" height="18" rx="6" fill="#FAF8FF" stroke="#BF7FF2" strokeWidth="1.2" />
      <circle cx="243" cy="51" r="3" fill="#7C3AED" />
      <rect x="251" y="49" width="32" height="4" rx="2" fill="#6D28D9" fillOpacity="0.7" />
      <rect x="232" y="68" width="44" height="5" rx="2.5" fill="#CBD5E1" />
      <rect x="232" y="79" width="58" height="5" rx="2.5" fill="#E2E8F0" />
      <rect x="232" y="90" width="34" height="5" rx="2.5" fill="#E2E8F0" />
    </svg>
  );
}

export function FreelanceShowcaseIllustration() {
  return (
    <svg
      viewBox="0 0 320 132"
      className="h-auto w-full select-none"
      fill="none"
      aria-hidden="true"
    >
      {/* Watch Showcase Browser Card */}
      <rect x="12" y="16" width="146" height="100" rx="14" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.4" />
      <circle cx="26" cy="28" r="2.5" fill="#CF6C6E" />
      <circle cx="35" cy="28" r="2.5" fill="#ECB744" />
      <circle cx="44" cy="28" r="2.5" fill="#6CDE7D" />
      <circle cx="62" cy="72" r="24" fill="#FAF8FF" stroke="#0A0B0E" strokeOpacity="0.75" strokeWidth="1.5" />
      <circle cx="62" cy="72" r="17" stroke="#CF6C6E" strokeWidth="1.2" strokeDasharray="2 3" />
      <path d="M62 61v11l7 4" stroke="#0A0B0E" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="98" y="54" width="44" height="7" rx="3.5" fill="#0A0B0E" fillOpacity="0.75" />
      <rect x="98" y="67" width="36" height="6" rx="3" fill="#CBD5E1" />
      <rect x="98" y="81" width="40" height="14" rx="7" fill="#CF6C6E" fillOpacity="0.18" />
      <rect x="106" y="86" width="24" height="4" rx="2" fill="#B94A4D" fillOpacity="0.75" />

      {/* Cafe Menu & Hotel Booking Stack */}
      <rect x="170" y="14" width="138" height="48" rx="12" fill="#FAFBFD" stroke="#E2E8F0" strokeWidth="1.3" />
      <rect x="184" y="27" width="18" height="22" rx="5" fill="#ECB744" fillOpacity="0.25" />
      <path d="M189 35h8M189 40h6" stroke="#B45309" strokeWidth="1.4" strokeLinecap="round" />
      <rect x="212" y="28" width="66" height="6" rx="3" fill="#0A0B0E" fillOpacity="0.7" />
      <rect x="212" y="40" width="48" height="5" rx="2.5" fill="#CBD5E1" />

      <rect x="170" y="70" width="138" height="48" rx="12" fill="#FFFFFF" stroke="#CF6C6E" strokeOpacity="0.48" strokeWidth="1.4" />
      <rect x="184" y="83" width="20" height="22" rx="5" fill="#4D7CFE" fillOpacity="0.16" />
      <path d="M189 91h10M191 96h6" stroke="#3B66E0" strokeWidth="1.4" strokeLinecap="round" />
      <rect x="214" y="84" width="62" height="6" rx="3" fill="#3B66E0" fillOpacity="0.75" />
      <rect x="214" y="96" width="52" height="5" rx="2.5" fill="#CBD5E1" />
    </svg>
  );
}

export function EventSystemsIllustration() {
  return (
    <svg
      viewBox="0 0 320 132"
      className="h-auto w-full select-none"
      fill="none"
      aria-hidden="true"
    >
      {/* Scoring & Mark Entry Board */}
      <rect x="12" y="16" width="182" height="100" rx="14" fill="#FAFBFD" stroke="#E2E8F0" strokeWidth="1.4" />
      <rect x="26" y="30" width="64" height="7" rx="3.5" fill="#CF6C6E" fillOpacity="0.45" />
      <rect x="150" y="28" width="28" height="12" rx="6" fill="#ECB744" fillOpacity="0.26" />
      <rect x="26" y="48" width="152" height="16" rx="5" fill="#FFFFFF" stroke="#E6EAEF" />
      <rect x="34" y="54" width="68" height="4.5" rx="2.2" fill="#0A0B0E" fillOpacity="0.7" />
      <rect x="134" y="54" width="32" height="4.5" rx="2.2" fill="#16A34A" fillOpacity="0.7" />
      <rect x="26" y="70" width="152" height="16" rx="5" fill="#FFFFFF" stroke="#E6EAEF" />
      <rect x="34" y="76" width="58" height="4.5" rx="2.2" fill="#CBD5E1" />
      <rect x="134" y="76" width="28" height="4.5" rx="2.2" fill="#3B66E0" fillOpacity="0.7" />
      <rect x="26" y="92" width="152" height="14" rx="5" fill="#FFFFFF" stroke="#E6EAEF" />
      <rect x="34" y="97" width="76" height="4.5" rx="2.2" fill="#CBD5E1" />

      {/* Poster & Frame Generator Card */}
      <rect x="206" y="16" width="102" height="100" rx="14" fill="#FFFFFF" stroke="#CF6C6E" strokeOpacity="0.48" strokeWidth="1.4" />
      <rect x="220" y="28" width="74" height="54" rx="8" fill="#FAF8FF" stroke="#BF7FF2" strokeWidth="1.5" strokeDasharray="3 2" />
      <circle cx="257" cy="49" r="10" fill="#CF6C6E" fillOpacity="0.2" />
      <path d="M242 74c3-7 9-10 15-10s12 3 15 10" stroke="#B94A4D" strokeWidth="1.5" strokeLinecap="round" />
      <rect x="226" y="91" width="62" height="13" rx="6.5" fill="#CF6C6E" fillOpacity="0.16" />
      <rect x="237" y="95.5" width="40" height="4" rx="2" fill="#B94A4D" fillOpacity="0.75" />
    </svg>
  );
}
