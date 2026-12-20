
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
  /** Optional path or URL to your portrait image (place image inside /public) */
  portraitUrl?: string;
  /** Accessible alt text for the portrait image */
  portraitAlt?: string;
}

export type ProjectType = 'Solo' | 'Team' | 'Individual' | '';

export interface ProjectItem {
  /** Unique identifier used as React list key and optional anchor hook */
  id: string;
  /** Display title of the project */
  title: string;
  /** Optional year or date range (e.g., "2026" or "2025 – 2026") */
  date?: string;
  /** Whether the project was built solo or as part of a team */
  projectType: ProjectType;
  /** Optional team size; rendered only when projectType === 'Team' */
  teamSize?: number | string;
  /** Your specific role on the project */
  role: string;
  /** Optional short description of the problem this project solved */
  problem?: string;
  /** Short description of your solution */
  solution: string;
  /** List of technologies, frameworks, and tools used */
  stack: string[];
  /** Optional short, measurable result or impact achieved */
  outcome?: string;
  /** Optional high-level project description */
  description?: string;
  /** Optional point-by-point project description (array of points or a single string) */
  descriptionPoints?: string[] | string;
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
    role: string;
    teamSizeUnit: string;
    description: string;
    descriptionPoints: string;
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

export interface ReferenceLink {
  /** Short organization or community name */
  label: string;
  /** Full name or description */
  fullName: string;
  /** External link URL */
  url: string;
  /** Optional short description revealed when hovering the reference card */
  description?: string;
  /** Optional path or URL to an event/moment background photo (place files inside /public) */
  imageUrl?: string;
  /** Optional accessible description for the background image */
  imageAlt?: string;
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
  /** Optional heading for the organizations & communities references */
  referencesHeading?: string;
  /** Optional list of organization/community reference links */
  references?: ReferenceLink[];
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
  pageTitle: 'Pathindu Danadinu',
  fullName: 'Pathindu Danadinu',
  role: 'Computer Science Undergraduate - University of Kelaniya',
  resumeUrl: '/resume.pdf',
  resumeFileName: 'Pathindu-Danadinu-Resume.pdf',
  email: 'pathindu01@gmail.com',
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
  resumeLabel: 'Resume',
  cta: {
    label: 'Get In Touch',
    href: '#contact',
  },
};

/** Hero section copy and primary action links */
export const heroData: HeroData = {
  id: 'hero',
  valueProposition:
    'Computer Science undergraduate specializing in AI, building full-stack web applications, desktop software, and intelligent tools with Python, Java, C#, and React. Focused on clean architecture, practical problem-solving, and shipping reliable systems.',
  primaryCta: {
    label: 'Get In Touch',
    href: '#contact',
  },
  resumeCtaLabel: 'Download Resume',
  portraitUrl: '/Pathindu_Portrait.jpg',
  portraitAlt: 'Portrait of Pathindu Danadinu',
};

/** Selected projects section heading, field labels, and sample project entries */
export const projectsSectionData: ProjectsSectionData = {
  id: 'projects',
  heading: 'Selected Projects',
  labels: {
    role: 'Role',
    teamSizeUnit: 'members',
    description: 'Overview',
    descriptionPoints: 'Key Highlights',
    problem: 'The Problem',
    solution: 'The Solution',
    stack: 'The Stack',
    outcome: 'The Outcome',
    liveDemo: 'Live Demo',
    githubRepo: 'GitHub Repository',
  },
  items: [
    {
      id: 'voxvision',
      title: 'VoxVision — Smart Cash & Document Reader',
      date: '2026',
      projectType: 'Team',
      teamSize: 6,
      role: 'Backend Developer',
      problem:
        'People with visual impairments face barriers when reading printed documents or identifying banknotes independently.',
      solution:
        'Built the FastAPI backend that processes uploaded and camera-captured images through the Google Gemini API for document and currency recognition, then converts the results into spoken audio.',
      stack: [
        'Python',
        'FastAPI',
        'Google Gemini API',
        'Google Cloud TTS',
        'React',
        'JavaScript',
      ],
      outcome:
        'Deployed a live assistive web app supporting bilingual English and Sinhala audio playback.',
      description: '',
      descriptionPoints: [
        'Designed FastAPI endpoints to process uploaded and device-captured images.',
        'Integrated Google Gemini API to extract document text and identify banknote values.',
        'Formatted responses for spoken playback in English and Sinhala via Google Cloud Text-to-Speech (MP3).',
      ],
      liveUrl: 'https://voxvision-asea.onrender.com/',
      // repoUrl: 'https://github.com/VoxVision-Team/VoxVision',
    },
    {
      id: 'focus-track',
      title: 'Focus Track',
      date: '2025',
      projectType: 'Team',
      teamSize: 6,
      role: 'Team Lead',
      problem:
        'Users need a lightweight way to monitor and analyze how much time they spend across desktop applications.',
      solution:
        'Led a 6-person team to build a Windows desktop productivity tracker that monitors active applications, logs sessions to SQLite, and visualizes focus analytics.',
      stack: [
        'C#',
        '.NET 10',
        'Windows Forms',
        'SQLite',
        'Entity Framework Core',
        'GDI+',
      ],
      descriptionPoints: [
        'Tracks active windows in the background using Windows WinAPI calls.',
        'Stores session history in SQLite through Entity Framework Core.',
        'Renders custom GDI+ dashboards and charts with CSV and PDF report exports.',
        'Supports app categories, daily limits, historical filtering, and system-tray notifications.',
      ],
      repoUrl: 'https://github.com/Pathindu/FocusTrack',
    },
    {
      id: 'nextgen-social-media-platform',
      title: 'NextGen Social Media Platform',
      date: '2025',
      projectType: 'Team',
      teamSize: 6,
      role: 'Fullstack Developer',
      description:
        'A Spring Boot social platform for creative users to publish privacy-controlled content, manage friendships, and receive activity notifications.',
      solution: '',
      stack: [
        'Java',
        'Spring Boot',
        'Spring Security',
        'Spring Data JPA',
        'Thymeleaf',
        'MySQL',
      ],
      descriptionPoints: [
        'Implemented registration, login, credential hashing, and authorization.',
        'Built public, friends-only, and private post visibility controls.',
        'Added AJAX-powered likes, comments, and interactive feeds.',
        'Developed friend requests, feed filtering and sorting, user profiles, and notifications.',
      ],
      repoUrl: 'https://github.com/HIRUSHAN0831/NextGen-Social-Media-Platform',
    },
    /* {
      id: 'faculty-management-system',
      title: 'Faculty Management System',
      date: '2025',
      projectType: 'Team',
      teamSize: 6,
      role: 'Fullstack Developer',
      problem:
        'Academic records—including students, lecturers, courses, enrollments, grades, and timetables—needed a centralized management system.',
      solution:
        'Built a role-based Java Swing desktop application backed by Azure MySQL, providing tailored dashboards for administrators, lecturers, and students.',
      stack: ['Java', 'Java Swing', 'JDBC', 'Azure MySQL'],
      descriptionPoints: [
        'Structured the codebase with MVC and DAO patterns and role-specific Admin, Lecturer, and Student dashboards.',
        'Implemented CRUD operations for academic records, course enrollments, grades, and timetable images.',
        'Designed relational schemas and MySQL triggers to automatically maintain department staff and degree student counts.',
      ],
      repoUrl: 'https://github.com/FMS-Group05/faculty-management-system',
    }, */
    {
      id: 'socket-programming',
      title: 'Socket Programming Chat Application',
      date: '2025',
      projectType: 'Solo',
      role: '',
      solution: '',
      description:
        'A multi-client Python desktop chat application with a Tkinter GUI supporting concurrent messaging over both TCP and UDP protocols.',
      stack: ['Python', 'TCP/UDP Sockets', 'Multithreading', 'Tkinter'],
      descriptionPoints: [
        'Built separate multithreaded client and server applications to handle concurrent TCP and UDP connections.',
        'Implemented fixed-length message headers to reliably frame and receive complete UTF-8 payloads.',
        'Broadcasts real-time messages along with client connection and disconnection events.',
        'Created dedicated Tkinter interfaces for server monitoring, client messaging, and chat history.',
      ],
      repoUrl: 'https://github.com/Pathindu/Socket-Programming',
    },
    {
      id: 'algorithm-visualizer',
      title: 'Algorithm Visualizer',
      date: '2025',
      projectType: 'Solo',
      role: '',
      solution: '',
      description:
        'A Windows Forms desktop application that animates sorting and pathfinding algorithms step by step using custom GDI+ rendering.',
      stack: ['C#', '.NET', 'Windows Forms', 'GDI+'],
      descriptionPoints: [
        "Visualizes Quick Sort, Insertion Sort, and Dijkstra's pathfinding algorithm.",
        'Provides interactive controls for start/end nodes, custom walls, and random obstacles.',
        'Supports adjustable array sizes, grid dimensions, and animation speeds.',
      ],
      repoUrl: 'https://github.com/Pathindu/AlgorithmVisualizer',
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
      skills: [
        'TypeScript',
        'JavaScript',
        'React',
        'Next.js',
        'Vite',
        'Thymeleaf',
        'HTML5',
        'CSS3',
      ],
    },
    {
      id: 'backend-databases',
      category: 'Backend & Databases',
      skills: [
        'Python',
        'FastAPI',
        'Java',
        'Spring Boot',
        'C# / .NET',
        'Node.js',
        'MySQL',
        'SQLite',
        'REST APIs',
        'Multithreading',
        'Socket Programming (TCP/UDP)',
      ],
    },
    {
      id: 'tools-devops',
      category: 'Tools & DevOps',
      skills: [
        'Git',
        'GitHub',
        'Docker',
        'Linux',
        'Azure MySQL',
        'GitHub Pages',
        'Figma',
      ],
    },
    {
      id: 'other-specialties',
      category: 'AI & Other Specialties',
      skills: [
        'Google Gemini API',
        'Google Cloud TTS',
        'Local LLMs (Ollama)',
        'Natural Language Processing',
        'Desktop UI (WinForms, Swing, Tkinter)',
        '3D Modeling (Blender, Fusion 360)',
      ],
    },
  ],
};

/** About section biography paragraphs and optional personal highlights */
export const aboutSectionData: AboutSectionData = {
  id: 'about',
  heading: 'About Me',
  paragraphs: [
    'I am a Computer Science undergraduate at the University of Kelaniya specializing in Artificial Intelligence. I enjoy building practical, end-to-end software across web, desktop, and AI—from assistive FastAPI and React applications to low-level Windows utilities and database-driven systems.',
    'I take a hands-on, fundamentals-first approach to engineering. Whether leading a project team, contributing to university software systems, or experimenting with new tools on my own, I focus on clean architecture, maintainable code, and solving real problems rather than overcomplicating them.',
  ],
  highlightsHeading: 'Highlights & Interests',
  highlights: [
    'Contributed to the Research Grant Management System (RGMS) under FCT Technologies at the University of Kelaniya',
    'Active in university tech communities CSSA, FOSS Community, IEEE CS including organizing LAUNCH’26',
    'Experimenting with local LLMs (Ollama), autonomous AI workflows, and Linux environments',
    'Designing custom 3D models in Blender and 3D-printing functional parts and hardware enclosures',
  ],
  referencesHeading: 'Find more about...',
  references: [
    {
      label: 'FCT Technologies',
      fullName: 'Faculty of Computing & Technology Developer Club',
      url: 'https://www.linkedin.com/company/fct-technologies-university-of-kelaniya/', // update if FCT Technologies has a dedicated page
      description:
        'What is FCT Technologies, the software development unit under IICFCT, provides undergraduates with valuable opportunities to gain hands-on experience through real-world industry projects.',
      imageUrl: '/FCTT.JPG', // replace with an event/moment photo in /public
      imageAlt: 'FCT Technologies moment',
    },
    {
      label: 'CSSA',
      fullName: 'Computer Science Students’ Association — UoK',
      url: 'https://cssa.lk', // fallback: https://fct.kln.ac.lk/clubs-associations/cssa
      description:
        'Active member supporting student-led workshops, technical sessions, and collaborative initiatives within the Computer Science community.',
      imageUrl: '/reference-placeholder.svg', // replace with an event/moment photo in /public
      imageAlt: 'CSSA University of Kelaniya event moment',
    },
    {
      label: 'FOSS Community',
      fullName: 'Free & Open Source Software — UoK',
      url: 'https://fossuok.org/',
      description:
        "Imagine a world where code is shared freely, not locked away. That’s the essence of Open Source Software (FOSS), a community where developers build, learn, and innovate together by sharing knowledge and creations. And here at the University of Kelaniya, we're building our own FOSS haven – a vibrant community of tech enthusiasts. Whether you're a coding whiz or a curious beginner, there's a place for you.",
      imageUrl: '/foss.png', // replace with an event/moment photo in /public
      imageAlt: 'FOSS Community University of Kelaniya event moment',
    },
    {
      label: 'IEEE CS UoK',
      fullName: 'IEEE Computer Society Student Branch Chapter',
      url: 'https://fct.kln.ac.lk/clubs-associations/ieee-cs-chapter',
      description:
        'IEEE Computer Society is a professional society of the Institute of Electrical and Electronics Engineers. Its purpose and scope is "to advance the theory, practice, and application of computer and information processing science and technology" and the "professional standing of its members."',
      imageUrl: '/IEEE.jpg', // replace with an event/moment photo in /public
      imageAlt: 'IEEE CS UoK event moment',
    },
    {
      label: 'LAUNCH’26',
      fullName: 'LAUNCH’26',
      url: 'https://www.launch26.space/',
      description:
        "Organized by the IEEE Computer Society Student Chapter of the University of Kelaniya, LAUNCH'26 brings undergraduates together to build practical, technology-driven solutions for real industry challenges.",
      imageUrl: '/Launch26.png', // replace with an event/moment photo in /public
      imageAlt: 'LAUNCH’26 event moment',
    },
  ],
};

/** Contact section and footer links, CTA, and copyright metadata */
export const contactFooterData: ContactFooterData = {
  id: 'contact',
  heading: 'Get In Touch',
  ctaMessage:
    'Open to software engineering and AI internships, project collaborations, and new opportunities. Whether you have a role in mind or just want to talk tech, feel free to send an email or connect below.',
  emailLabel: 'Email',
  socialLinksAriaLabel: 'Professional and social links',
  socialLinks: [
    { label: 'GitHub', url: 'https://github.com/Pathindu' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/pathindu-de-silva-246029266/' },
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
