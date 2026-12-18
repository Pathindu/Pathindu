/**
 * Portfolio Data Configuration
 * ----------------------------
 * Single source of truth for all content rendered across the portfolio.
 * Replace the sample placeholder values below with your own personal details,
 * projects, skills, bio, and links. No UI component contains hardcoded text.
 */

// ---------------------------------------------------------------------------
// Type Definitions
// ---------------------------------------------------------------------------

export interface SiteMeta {
  /** Browser tab title */
  pageTitle: string;
  /** Your full name (used in header brand, hero, and copyright line) */
  fullName: string;
  /** Your primary professional title or role */
  role: string;
  /** Path or URL to your downloadable resume PDF (place PDF inside /public) */
  resumeUrl: string;
  /** Suggested filename when visitors download your resume */
  resumeFileName: string;
  /** Direct email address (without the mailto: prefix) */
  email: string;
}

export interface NavLinkItem {
  /** Visible navigation link text */
  label: string;
  /** Target anchor or URL (e.g., "#projects") */
  href: string;
}

export interface NavigationData {
  /** Accessible label for the primary <nav> element */
  ariaLabel: string;
  /** Anchor target for the brand/name link in the header */
  brandHref: string;
  /** Main section anchor links */
  links: NavLinkItem[];
  /** Label for the resume download link in the header */
  resumeLabel: string;
  /** Primary CTA button/link in the header */
  cta: NavLinkItem;
}

export interface HeroData {
  /** Anchor ID for the hero section */
  id: string;
  /** 1-2 sentence value proposition or introduction */
  valueProposition: string;
  /** Primary call-to-action link (e.g., "Get In Touch") */
  primaryCta: NavLinkItem;
  /** Label for the resume download link in the hero */
  resumeCtaLabel: string;
}

export interface ProjectItem {
  /** Unique identifier used as React list key and optional anchor hook */
  id: string;
  /** Display title of the project */
  title: string;
  /** Short description of the problem this project solved */
  problem: string;
  /** Short description of your solution, including your specific role */
  solution: string;
  /** List of technologies, frameworks, and tools used */
  stack: string[];
  /** Short, measurable result or impact achieved */
  outcome: string;
  /** Optional live deployment URL (omit or leave empty to hide the link) */
  liveUrl?: string;
  /** Optional source code repository URL (omit or leave empty to hide the link) */
  repoUrl?: string;
}

export interface ProjectsSectionData {
  /** Anchor ID for the projects section */
  id: string;
  /** Section heading */
  heading: string;
  /** Labels for each structured field inside a project article */
  labels: {
    problem: string;
    solution: string;
    stack: string;
    outcome: string;
    liveDemo: string;
    githubRepo: string;
  };
  /** Array of 3-4 featured projects */
  items: ProjectItem[];
}

export interface SkillCategory {
  /** Unique identifier for the skill category */
  id: string;
  /** Category heading (e.g., "Frontend", "Backend & Databases") */
  category: string;
  /** List of skills or technologies within this category */
  skills: string[];
}

export interface SkillsSectionData {
  /** Anchor ID for the skills section */
  id: string;
  /** Section heading */
  heading: string;
  /** Categorized skill groups */
  categories: SkillCategory[];
}

export interface AboutSectionData {
  /** Anchor ID for the about section */
  id: string;
  /** Section heading */
  heading: string;
  /** Ordered list of biography paragraphs */
  paragraphs: string[];
  /** Optional heading for the highlights/interests list */
  highlightsHeading?: string;
  /** Optional list of personal highlights, values, or interests */
  highlights?: string[];
}

export interface SocialLinkItem {
  /** Platform or link display name (e.g., "GitHub", "LinkedIn") */
  label: string;
  /** Full profile URL */
  url: string;
}

export interface ContactFooterData {
  /** Anchor ID for the contact section */
  id: string;
  /** Section heading */
  heading: string;
  /** Short closing call-to-action message */
  ctaMessage: string;
  /** Prefix or label for the direct email link */
  emailLabel: string;
  /** Accessible label for the social links list */
  socialLinksAriaLabel: string;
  /** Professional and social profile links */
  socialLinks: SocialLinkItem[];
  /** Label for the downloadable resume link in the footer */
  resumeLabel: string;
  /** Text appended after "© <year> <fullName>." in the copyright line */
  copyrightSuffix: string;
}

// ---------------------------------------------------------------------------
// Sample Placeholder Data (Replace with your own details)
// ---------------------------------------------------------------------------

/** Core identity, contact email, and resume metadata */
export const siteMeta: SiteMeta = {
  pageTitle: 'Alex Rivera — Full-Stack Software Engineer',
  fullName: 'Alex Rivera',
  role: 'Full-Stack Software Engineer',
  resumeUrl: '/resume.pdf',
  resumeFileName: 'Alex-Rivera-Resume.pdf',
  email: 'alex.rivera@example.com',
};

/** Header brand link, section anchors, and header action links */
export const navigationData: NavigationData = {
  ariaLabel: 'Primary navigation',
  brandHref: '#hero',
  links: [
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],
  resumeLabel: 'Resume (PDF)',
  cta: {
    label: 'Get In Touch',
    href: '#contact',
  },
};

/** Hero section copy and primary action links */
export const heroData: HeroData = {
  id: 'hero',
  valueProposition:
    'I build reliable, maintainable web applications and developer tools with TypeScript, React, and scalable backend services. Focused on clean architecture, measurable performance, and shipping products users depend on.',
  primaryCta: {
    label: 'Get In Touch',
    href: '#contact',
  },
  resumeCtaLabel: 'Download Resume',
};

/** Selected projects section heading, field labels, and sample project entries */
export const projectsSectionData: ProjectsSectionData = {
  id: 'projects',
  heading: 'Selected Projects',
  labels: {
    problem: 'The Problem',
    solution: 'The Solution',
    stack: 'The Stack',
    outcome: 'The Outcome',
    liveDemo: 'Live Demo',
    githubRepo: 'GitHub Repository',
  },
  items: [
    {
      id: 'pulseboard-analytics',
      title: 'PulseBoard — Real-Time Operations Dashboard',
      problem:
        'Support and engineering teams lacked a unified view of service incidents, leading to delayed triage across multiple monitoring tools.',
      solution:
        'As Lead Frontend Engineer, I designed and built a real-time incident dashboard powered by WebSockets, structured alert filtering, and role-based views.',
      stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'WebSockets', 'Docker'],
      outcome:
        'Reduced mean time to acknowledge (MTTA) critical incidents by 38% across a 40-person engineering team.',
      liveUrl: 'https://pulseboard.example.com',
      repoUrl: 'https://github.com/example/pulseboard',
    },
    {
      id: 'ledgerflow-api',
      title: 'LedgerFlow — Automated Invoice & Billing Engine',
      problem:
        'Small SaaS teams spent hours each month reconciling subscription usage, failed payments, and manual PDF invoices.',
      solution:
        'As Full-Stack Developer, I architected an idempotent webhook processing pipeline and self-serve billing portal with automated retry logic and audit trails.',
      stack: ['TypeScript', 'Express', 'PostgreSQL', 'Redis', 'Stripe API', 'React'],
      outcome:
        'Automated 95% of monthly billing operations and recovered 14% of previously failed recurring payments.',
      liveUrl: 'https://ledgerflow.example.com',
      repoUrl: 'https://github.com/example/ledgerflow',
    },
    {
      id: 'docsmith-cli',
      title: 'DocSmith — Open-Source API Documentation Generator',
      problem:
        'Internal API documentation frequently drifted out of sync with production TypeScript schemas and OpenAPI specs.',
      solution:
        'As Creator and Maintainer, I built a zero-config CLI that parses OpenAPI 3.1 specifications and generates static, searchable reference pages during CI builds.',
      stack: ['TypeScript', 'Node.js', 'Vite', 'OpenAPI', 'GitHub Actions'],
      outcome:
        'Adopted by 120+ repositories with over 4,500 monthly npm downloads and zero manual doc updates required.',
      repoUrl: 'https://github.com/example/docsmith-cli',
    },
    {
      id: 'routeopt-logistics',
      title: 'RouteOpt — Delivery Dispatch Planner',
      problem:
        'Regional dispatchers planned multi-stop delivery routes manually in spreadsheets, causing high fuel costs and missed delivery windows.',
      solution:
        'As Backend & Integration Engineer, I implemented a constraint-based route optimization service and an interactive dispatch schedule view for operations staff.',
      stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'PostgreSQL', 'Docker'],
      outcome:
        'Cut daily route planning time from 2 hours to under 10 minutes and lowered average delivery mileage by 19%.',
      liveUrl: 'https://routeopt.example.com',
    },
  ],
};

/** Categorized skills and technologies */
export const skillsSectionData: SkillsSectionData = {
  id: 'skills',
  heading: 'Skills & Technologies',
  categories: [
    {
      id: 'frontend',
      category: 'Frontend',
      skills: ['TypeScript', 'JavaScript (ES2022+)', 'React', 'HTML5', 'CSS3', 'Vite'],
    },
    {
      id: 'backend-databases',
      category: 'Backend & Databases',
      skills: ['Node.js', 'Express', 'Python', 'FastAPI', 'PostgreSQL', 'Redis', 'REST APIs'],
    },
    {
      id: 'tools-devops',
      category: 'Tools & DevOps',
      skills: ['Git', 'GitHub Actions', 'Docker', 'Linux', 'CI/CD', 'Vitest'],
    },
    {
      id: 'other-specialties',
      category: 'Other Specialties',
      skills: [
        'System Architecture',
        'Web Accessibility (WCAG)',
        'Performance Optimization',
        'Technical Documentation',
      ],
    },
  ],
};

/** About section biography paragraphs and optional personal highlights */
export const aboutSectionData: AboutSectionData = {
  id: 'about',
  heading: 'About Me',
  paragraphs: [
    'I am a software engineer who enjoys turning ambiguous product requirements into clear, durable software. Over the past several years, I have worked across the stack—from accessible React interfaces to resilient backend APIs and automated deployment pipelines.',
    'I care deeply about maintainability, thoughtful data modeling, and pragmatic engineering tradeoffs. Whether collaborating with a cross-functional product team or contributing to open-source tooling, I aim to leave every codebase easier to understand than I found it.',
  ],
  highlightsHeading: 'Highlights & Interests',
  highlights: [
    'Contributing to open-source developer tooling and TypeScript ecosystems',
    'Writing technical deep-dives on web architecture and performance',
    'Mentoring junior engineers through code reviews and pair programming',
    'Exploring distributed systems, developer ergonomics, and coffee brewing',
  ],
};

/** Contact section and footer links, CTA, and copyright metadata */
export const contactFooterData: ContactFooterData = {
  id: 'contact',
  heading: 'Get In Touch',
  ctaMessage:
    'Interested in working together, discussing a role, or talking through a technical problem? Feel free to reach out directly by email or connect on any of the platforms below.',
  emailLabel: 'Email',
  socialLinksAriaLabel: 'Professional and social links',
  socialLinks: [
    { label: 'GitHub', url: 'https://github.com/example' },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/example' },
    { label: 'X / Twitter', url: 'https://x.com/example' },
  ],
  resumeLabel: 'Download Resume (PDF)',
  copyrightSuffix: 'All rights reserved.',
};

/** Combined export for convenient single-object importing if preferred */
export const portfolioData = {
  siteMeta,
  navigation: navigationData,
  hero: heroData,
  projects: projectsSectionData,
  skills: skillsSectionData,
  about: aboutSectionData,
  contactFooter: contactFooterData,
};
