export const skillCategories = [
  {
    id: 1,
    category: "Web & UI",
    skills: ["React", "Tailwind CSS", "JavaScript", "Bootstrap", "HTML/CSS"],
  },
  {
    id: 2,
    category: "Development & Collaboration",
    skills: ["Flutter", "Firebase", "Git", "GitHub", "Canva"],
  },
  {
    id: 3,
    category: "Creative & Performance",
    skills: [
      "Singing",
      "Theater & Film Acting",
      "Modeling",
      "Event Hosting & Presentation",
    ],
  },
];

export const projectsData = [
  {
    id: 1,
    number: "01",
    title: "@princessdiary — Long Weekend HTML5 Essay",
    category: "Web",
    subtitle: "Semantic HTML5 & Inline CSS Personal Blog Entry",
    description:
      "A social-feed-inspired 500-word personal weekend journal built with semantic HTML5 elements and inline CSS. Designed around a clean profile card layout with day-by-day tabs (Saturday, Sunday, Monday), photo framing, and story highlights.",
    highlights: [
      "Structured using semantic HTML5 elements and custom inline CSS styling",
      "Designed a centered social-profile card layout with day navigation tabs",
      "Combined personal photography with a 500+ word narrative essay",
    ],
    tech: ["HTML5", "Inline CSS", "UI Layout"],
    image: "./projects/proj1.png",
    githubUrl: "https://github.com/saludprincess808-beep",
  },
  {
    id: 2,
    number: "02",
    title: "Personal Profile & Performing Arts Showcase",
    category: "Web",
    subtitle: "Multi-Page CSS Box Model & Flexbox Website",
    description:
      "A three-page personal profile website celebrating both BSIT studies and roots in performing arts. Features a full-screen welcome splash page, categorized talent cards across acting, music, instruments, and modeling, and a centered contact card.",
    highlights: [
      "Combined inline, internal, and external CSS stylesheets across 3 linked pages",
      "Built responsive multi-column skill cards using CSS Flexbox and the Box Model",
      "Created a cohesive plum and ivory aesthetic with clean navigation states",
    ],
    tech: ["HTML5", "CSS3", "Flexbox", "Box Model"],
    image: "./projects/proj2.png",
    githubUrl: "https://github.com/saludprincess808-beep",
  },
  {
    id: 3,
    number: "03",
    title: "Behind the Cameras and Curtains",
    category: "Web",
    subtitle: "Editorial Blog Magazine with CSS Grid & Mobile Layout",
    description:
      "A multi-page personal blog magazine documenting early auditions, commercial shoots, Star Magic workshops, and stage performances. Built using CSS Grid with a structured editorial sidebar featuring Editor's Notes, Quick Facts, and Milestones.",
    highlights: [
      "Engineered a responsive magazine layout using CSS Grid and mobile media queries",
      "Designed an interactive sidebar (<aside>) for milestones and quick facts",
      "Organized 10+ authentic storytelling entries across Home, Articles, and About pages",
    ],
    tech: ["HTML5", "CSS Grid", "Responsive Design"],
    image: "./projects/proj3.png",
    githubUrl: "https://github.com/saludprincess808-beep",
  },
  {
    id: 4,
    number: "04",
    title: "Budget Buddy — Mobile App UI/UX & Usability Study",
    category: "UI/UX",
    subtitle: "USERDES Mobile Prototype & Student User Testing",
    description:
      "A student-focused food budgeting and affordable meal discovery app prototype ('Eat Well. Spend Smart.') designed in Canva. Validated through structured usability testing with 3 college student testers to refine spacing, contrast, and navigation flow.",
    highlights: [
      "Designed end-to-end mobile screens: weekly budget tracker, meal search, deals, and saved recipes",
      "Conducted formal usability testing and analyzed positive/negative feedback tables",
      "Refined visual hierarchy and color contrast based on real student tester insights",
    ],
    tech: ["Canva", "UI/UX Prototyping", "Usability Testing"],
    image: "./projects/proj4.png",
    githubUrl: "https://github.com/saludprincess808-beep",
  },
  {
    id: 5,
    number: "05",
    title: "Budget Buddy — Bootstrap Web Implementation",
    category: "Web",
    subtitle: "Responsive Wireframe Translation with Bootstrap 5",
    description:
      "Translated the Budget Buddy USERDES wireframe into a coded, responsive web interface utilizing 7+ Bootstrap components and utility classes—bringing the login screen, weekly spending overview, meal discovery, and category bars to life.",
    highlights: [
      "Implemented 7+ Bootstrap components including cards, progress bars, badges, and navs",
      "Maintained faithful visual consistency with the original USERDES wireframe",
      "Utilized Bootstrap spacing, flex, and grid utilities for clean mobile framing",
    ],
    tech: ["HTML5", "Bootstrap 5", "CSS3"],
    image: "./projects/proj5.png",
    githubUrl: "https://github.com/saludprincess808-beep",
  },
  {
    id: 6,
    number: "06",
    title: "DormMate Expense Tracker",
    category: "Web",
    subtitle: "Shared Roommate Budget App in Vanilla JavaScript",
    description:
      "A two-file Vanilla JavaScript web app built for roommates to track shared groceries, utilities, and dorm supplies transparently. Features weekly share configuration, live budget progress bars, category filtering, and automatic split-balance calculation.",
    highlights: [
      "Built using modern ES6+ JavaScript: destructuring, spread (...), .filter(), .map(), and .reduce()",
      "Calculates real-time split balances ('Princess owes Elle') and weekly budget usage",
      "Styled with a crisp neo-brutalist card aesthetic and interactive category filters",
    ],
    tech: ["Vanilla JavaScript", "ES6+", "HTML5", "CSS3"],
    image: "./projects/proj6.png",
    githubUrl: "https://github.com/saludprincess808-beep",
  },
  {
    id: 7,
    number: "07",
    title: "Budget Buddy — React + Vite & Tailwind Rebuild",
    category: "Web",
    subtitle: "Component-Based Interactive Web Application",
    description:
      "Rebuilt the Budget Buddy prototype from the ground up as a full-screen, interactive React + Vite application styled with Tailwind CSS. Features live meal search, category filtering, interactive expense logging, saved favorites, and multi-tab state navigation.",
    highlights: [
      "Architected reusable React components with Props destructuring and .map() rendering",
      "Implemented live search filtering, dynamic expense addition, and bookmark states via useState",
      "Styled with Tailwind CSS for seamless responsiveness across desktop and mobile",
    ],
    tech: ["React", "Vite", "Tailwind CSS", "JavaScript"],
    image: "./projects/proj7.png",
    githubUrl: "https://github.com/saludprincess808-beep",
  },
  {
    id: 8,
    number: "08",
    title: "WeSpend — Expense Reimbursement & Approval System",
    category: "Enterprise",
    subtitle: "Multi-Role Workflow & Dashboard Platform (Group 3 — ITchyworms)",
    description:
      "A centralized expense reimbursement and approval platform built collaboratively to eliminate manual paperwork and delays. Supports four distinct user roles—Employee, Manager, Finance, and Admin—with receipt uploads, approval queues, and audit metrics.",
    highlights: [
      "Engineered role-based workflows across Employee, Manager, Finance, and Admin dashboards",
      "Enforced business rules: mandatory receipt uploads, locked submitted claims, and rejection comments",
      "Built real-time overview metrics, sortable approval queues, and payment method management",
    ],
    tech: ["OutSystems", "Low-Code", "Role-Based Access", "Database"],
    image: "./projects/proj8.png",
    githubUrl: "https://github.com/saludprincess808-beep",
  },
];