import amazonShot from "../Images/Project2.png";
import treadmillShot from "../Images/Project3.jpg";

export const profile = {
  name: "Jayesh Waghela",
  email: "jayesh.vghl21@gmail.com",
  phone: "+91 7447646652",
  location: "Pune, Maharashtra, India",
  timeZone: "Asia/Kolkata",
  careerStart: new Date(2025, 3, 8),
  resume:
    "https://docs.google.com/document/d/19wMgomMsGq4NPlY7_XDJNRkPbrjZyM7K/edit?usp=sharing&ouid=109944332221212990582&rtpof=true&sd=true",
  roles: [
    "Angular Developer",
    "Data Analyst",
    "Power BI Developer",
    "Frontend Engineer",
  ],
};

export const navItems = [
  "home",
  "about",
  "skills",
  "experience",
  "projects",
  "contact",
];

export const socials = [
  { href: "https://github.com/jayesh7007", icon: "fab fa-github", label: "GitHub" },
  {
    href: "https://www.linkedin.com/in/jayesh-waghela-02571118a/",
    icon: "fab fa-linkedin-in",
    label: "LinkedIn",
  },
  { href: "https://x.com/Jayesh7007_", icon: "fab fa-x-twitter", label: "X / Twitter" },
  {
    href: "https://www.kaggle.com/jayesh7007",
    icon: "fab fa-kaggle",
    label: "Kaggle",
  },
];

// [name, proficiency %, icon, color]
export const skillGroups = {
  Frontend: [
    ["Angular", 90, "fab fa-angular", "#ef4444"],
    ["TypeScript", 88, "fas fa-code", "#3b82f6"],
    ["JavaScript", 84, "fab fa-js", "#eab308"],
    ["HTML", 92, "fab fa-html5", "#f97316"],
    ["CSS", 88, "fab fa-css3-alt", "#3b82f6"],
    ["React", 76, "fab fa-react", "#22d3ee"],
  ],
  "Backend & APIs": [
    ["REST APIs", 80, "fas fa-server", "#22c55e"],
    ["FastAPI", 78, "fas fa-bolt", "#14b8a6"],
  ],
  "Data & Analytics": [
    ["Power BI", 88, "fas fa-chart-line", "#eab308"],
    ["Python", 82, "fab fa-python", "#60a5fa"],
    ["NumPy", 80, "fas fa-calculator", "#3b82f6"],
    ["Pandas", 82, "fas fa-table", "#818cf8"],
    ["Matplotlib", 78, "fas fa-chart-area", "#f97316"],
    ["SQL / Excel", 82, "fas fa-database", "#22d3ee"],
  ],
};

export const allSkills = Object.values(skillGroups).flat();

export const impact = [
  { value: 6, suffix: "+", label: "Projects shipped to production" },
  { value: 9, suffix: "+", label: "UAT cycles supported" },
  { value: 5, suffix: "+", label: "Power BI dashboards" },
];

export const journey = [
  {
    type: "work",
    title: "Jr. Software Engineer",
    status: "Current",
    date: "Aug 2025 – Present",
    tenureFrom: "2025-08-01",
    company: "GTS Finlabs Pvt. Ltd. (formerly FinBraine)",
    place: "Pune, India",
    bullets: [
      "Developing Angular frontend applications for cooperative banking Loan Origination (LOS) and Account Origination (AOS) systems with secure backend API integration.",
      "Implemented XLSX import functionality for bulk data ingestion, eliminating manual data entry through existing API flows.",
      "Built dynamic multi-step onboarding workflows with Angular Reactive Forms, validation, conditional logic, and reusable components.",
      "Delivered 6+ banking projects to production and supported 9+ UAT cycles by resolving UI bugs and implementing feature enhancements.",
    ],
    tags: ["Angular", "TypeScript", "Reactive Forms", "REST APIs"],
  },
  {
    type: "work",
    title: "IT Intern",
    status: "Completed",
    date: "Apr 2025 – Aug 2025 · 4 months",
    company: "FinBraine Fintech Pvt. Ltd.",
    place: "Pune, India",
    bullets: [
      "Designed and deployed 5+ interactive Power BI dashboards using DAX for real-time KPI tracking and reporting.",
      "Built a demo banking website in Angular with loaders, toasters, form validations, reusable components, and localStorage persistence.",
    ],
    tags: ["Power BI", "DAX", "Angular", "HTML / CSS"],
  },
  {
    type: "edu",
    title: "B.Tech, Information Technology",
    status: "CGPA 8.76",
    date: "2021 – 2025",
    company: "Vishwakarma Institute of Information Technology (VIIT)",
    place: "Pune, India",
    bullets: [
      "Built a strong foundation in software development, databases and data analytics.",
    ],
    tags: ["DSA", "DBMS", "Web Dev", "Analytics"],
  },
];

export const projects = [
  {
    title: "Aadishakti Astro & Vastu",
    category: "Web",
    description:
      "Freelance business website for an astrology and Vastu consultancy, designed, developed, and deployed with WhatsApp booking, direct call integration, and custom-domain hosting.",
    tags: ["Angular", "Responsive UI", "Vercel"],
    icon: "fas fa-laptop-code",
    colors: "from-indigo-500/40 to-purple-600/40",
    domain: "aadishakti-astro-vastu.vercel.app",
    link: "https://aadishakti-astro-vastu.vercel.app",
    linkLabel: "Live website",
    linkIcon: "fas fa-arrow-up-right-from-square",
    badge: "Freelance",
  },
  {
    title: "Cooperative Banking LOS & AOS",
    category: "Web",
    description:
      "Angular-based Loan Origination and Account Origination systems with secure API integration, reusable onboarding workflows, validation, and production support.",
    tags: ["Angular", ".NET Web API", "Power BI"],
    icon: "fas fa-building-columns",
    colors: "from-sky-500/40 to-blue-700/40",
    domain: "enterprise · confidential",
    badge: "Enterprise",
  },
  {
    title: "Amazon E-commerce Dashboard",
    category: "Data",
    description:
      "Power BI dashboard visualizing order status, order volume by city and state, product categories, and total revenue KPIs.",
    tags: ["Power BI", "DAX", "SQL"],
    image: amazonShot,
    domain: "github.com/jayesh7007",
    link: "https://github.com/jayesh7007/Amazon-Ecommerce-Dashboard",
    linkLabel: "View on GitHub",
    linkIcon: "fab fa-github",
  },
  {
    title: "Treadmill Analytics",
    category: "Data",
    description:
      "Comprehensive data exploration project using Python, Pandas, and Matplotlib to extract consumer insights and market trends.",
    tags: ["Python", "Pandas", "Analytics"],
    image: treadmillShot,
    domain: "kaggle.com/jayesh7007",
    link: "https://www.kaggle.com/code/jayesh7007/the-treadmill-trends-a-data-driven-exploration",
    linkLabel: "View on Kaggle",
    linkIcon: "fab fa-kaggle",
  },
];
