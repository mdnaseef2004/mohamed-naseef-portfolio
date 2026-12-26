export interface ContactConfig {
  phone: string;
  phoneHref: string;
  whatsapp: string;
  email: string;
  emailHref: string;
  location: string;
  linkedin: string;
  instagram: string;
  githubUrl: string; // Set your GitHub URL here when ready
  portfolioDomain: string; // Set your custom domain here when live
}

export const PROFILE = {
  fullName: 'Mohamed Naseef N.',
  shortName: 'Mohamed Naseef',
  logo: 'NASEEF.DEV',
  identityTags: [
    'AI DEVELOPER',
    'DIGITAL SOLUTIONS',
    'SOFTWARE & AUTOMATION',
  ],
  hero: {
    mainHeadline: 'Turning Ideas Into Intelligent Digital Solutions.',
    supportingHeadline:
      'Building digital experiences, smarter systems, and automation that solve real-world problems.',
    shortIntro:
      "I'm Mohamed Naseef, a BCA graduate and digital solutions enthusiast with experience in CRM development, web applications, digital operations, and AI-assisted development.",
    availabilityText: 'Available for Opportunities • Bangalore, India',
  },
  about: {
    heading: 'Beyond Administration. Into Innovation.',
    paragraphs: [
      "I'm Mohamed Naseef N., a BCA graduate interested in building practical software solutions, digital platforms, CRM systems, and automation tools.",
      'With professional experience at Markaz Knowledge City, I work across digital operations, application development support, CRM management, and administrative technology.',
      'I enjoy transforming manual processes into organized digital workflows and building systems that make everyday operations easier and more efficient.',
      'My interests include AI-assisted development, web technologies, software automation, system integration, and digital transformation.',
      'I believe technology should not simply look impressive. It should solve meaningful problems.',
    ],
    focusAreas: [
      'AI-Assisted Development',
      'CRM Systems',
      'Digital Operations',
      'Workflow Automation',
      'Web Technologies',
      'System Integration',
    ],
  },
  cvPath: '/Mohamed_Naseef_CV.pdf',
  cvFileName: 'Mohamed_Naseef_CV.pdf',
  contact: {
    headline: "Let's Build Something Meaningful.",
    supportingText:
      'Have an idea, project, or opportunity? Let’s connect and explore how technology can make it happen.',
    phone: '+91 70102 98622',
    phoneHref: 'tel:+917010298622',
    whatsapp: 'https://wa.me/917010298622',
    email: 'mdnasef2004@gmail.com',
    emailHref: 'mailto:mdnasef2004@gmail.com',
    location: 'Bangalore, India',
    linkedin: 'https://linkedin.com/in/mohamed-naseef-n-87533a311',
    instagram: 'https://www.instagram.com/nashhhhiii?knvt=Z3hxNXI4eTIyMWhx&utm_source=qr',
    githubUrl: '', // Placeholder: add your GitHub URL here, e.g. 'https://github.com/username'
    portfolioDomain: '', // Placeholder: add your domain later
  } satisfies ContactConfig & { headline: string; supportingText: string },
  footer: {
    tagline: 'AI DEVELOPER | DIGITAL SOLUTIONS | SOFTWARE & AUTOMATION',
    copyright: '© 2026 Mohamed Naseef N. All Rights Reserved.',
  },
} as const;
