// Single source of truth for everything written on the site.
// Edit text here — components only handle layout.

export const profile = {
  name: "Anuradha Singh",
  initials: "as",
  role: "Full Stack Software Engineer",
  company: "SAT n Paper",
  location: "Bengaluru, India",
  city: "BLR",
  coords: "12.97° N, 77.59° E",
  timezone: "Asia/Kolkata",
  photo: "/images/me-about.png",
  resume: "/images/Anuradha_Resume.pdf",
  email: "anuradhasingh93661@gmail.com",
  phone: "+91 88401 10726",
  phoneHref: "tel:+918840110726",
  whatsapp: "https://wa.me/+918840110726",
  linkedin: "https://www.linkedin.com/in/anuradha-singh-230b8b253/",
  github: "https://github.com/Anuradha-04",
  intro:
    "Full Stack Software Engineer with 2+ years of experience designing and building scalable web applications with React.js, Next.js, TypeScript, FastAPI, Node.js and Python. I also build AI-powered applications with OpenAI APIs, LangChain, LangGraph and RAG.",
};

export const about = {
  lede:
    "I'm a Full Stack Software Engineer with 2+ years of experience building scalable web applications and AI-powered solutions. I specialise in React.js, Next.js, TypeScript, FastAPI, Node.js and Python, with hands-on experience integrating OpenAI APIs, LangChain and RAG-based applications.",
  metrics: [
    { value: "2+", label: "Years working" },
    { value: "5+", label: "Clients worldwide" },
    { value: "20+", label: "Projects completed" },
  ],
  focus: [
    {
      title: "Full-stack web apps",
      body: "Scalable SaaS applications with React.js, Next.js, FastAPI, Node.js, PostgreSQL and MongoDB.",
    },
    {
      title: "AI-powered products",
      body: "OpenAI APIs, LangChain, LangGraph, ChromaDB and Retrieval-Augmented Generation (RAG).",
    },
    {
      title: "APIs & cloud",
      body: "Secure REST APIs, backend performance work, and AWS services including S3, Lambda and Step Functions.",
    },
    {
      title: "Team delivery",
      body: "Working with cross-functional teams to ship high-performance, production-ready enterprise applications.",
    },
  ],
  education: {
    degree: "B.Com",
    school: "Swami Vivekanand Subharti University",
    years: "2020 — 2023",
  },
};

export type Role = {
  company: string;
  title: string;
  start: string;
  end: string;
  current?: boolean;
  points: string[];
  tags: string[];
};

export const experience: Role[] = [
  {
    company: "SAT n Paper",
    title: "Software Development Engineer (Full Stack + AI)",
    start: "Jun 2025",
    end: "Present",
    current: true,
    points: [
      "Developed scalable full-stack SaaS applications using React.js, Next.js, FastAPI, Node.js, PostgreSQL and MongoDB.",
      "Built AI-powered applications using OpenAI APIs, LangChain, LangGraph, ChromaDB and Retrieval-Augmented Generation (RAG).",
      "Designed secure REST APIs, optimised backend performance and integrated AWS services including S3, Lambda and Step Functions.",
      "Collaborated with cross-functional teams to deliver high-performance, production-ready enterprise applications.",
    ],
    tags: [
      "React.js",
      "Next.js",
      "TypeScript",
      "FastAPI",
      "Node.js",
      "PostgreSQL",
      "MongoDB",
      "AWS",
      "OpenAI",
      "LangChain",
      "LangGraph",
      "RAG",
    ],
  },
  {
    company: "The Entrepreneurship Network",
    title: "MERN Stack Developer",
    start: "Apr 2024",
    end: "Dec 2024",
    points: [
      "Developed and maintained full-stack web applications using the MERN stack.",
      "Built scalable REST APIs and integrated frontend applications with backend services.",
      "Designed responsive user interfaces and optimised application performance.",
      "Contributed to AI-powered features by integrating OpenAI APIs into web applications.",
    ],
    tags: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "TypeScript",
      "Tailwind CSS",
      "OpenAI API",
    ],
  },
];

export type Project = {
  name: string;
  company: string;
  body: string;
  stack: string[];
  url: string;
};

export const projects: Project[] = [
  {
    name: "Zupians Support",
    company: "SAT n Paper",
    body: "Enterprise Human Resource Management System for employee management, attendance, payroll, leave management and performance tracking.",
    stack: ["React.js", "Next.js", "FastAPI", "PostgreSQL", "AWS"],
    url: "https://support.zupians.com",
  },
  {
    name: "Product Academy",
    company: "SAT n Paper",
    body: "AI-powered platform for uploading product videos, generating intelligent summaries and extracting key insights to enhance learning and knowledge sharing.",
    stack: ["React.js", "FastAPI", "OpenAI", "LangChain", "LangGraph", "RAG", "ChromaDB"],
    url: "https://dev-academy.zupians.com/",
  },
  {
    name: "TEN AI Consulting Labs",
    company: "The Entrepreneurship Network",
    body: "Responsive interfaces and backend integrations for an AI consulting platform, improving user experience and application performance.",
    stack: ["React.js", "TypeScript", "Node.js"],
    url: "https://ten-ai-consulting-labs.vercel.app/",
  },
  {
    name: "TEN Online Travel",
    company: "The Entrepreneurship Network",
    body: "A modern travel booking platform with a responsive UI, dynamic API integrations and seamless booking workflows.",
    stack: ["React.js", "Express.js", "MongoDB"],
    url: "https://ten-online-travel.vercel.app/",
  },
  {
    name: "InternConnect",
    company: "The Entrepreneurship Network",
    body: "A recruitment platform connecting students with internships and recruiters through candidate management, job listings and recruiter dashboards.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "TypeScript"],
    url: "https://internconnect.vercel.app/",
  },
];

export type SkillGroup = {
  group: string;
  note: string;
  items: string[];
  /** Items highlighted with the accent colour. */
  featured?: string[];
};

export const skills: SkillGroup[] = [
  {
    group: "Full Stack",
    note: "Frontend & backend",
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Redux",
      "Tailwind CSS",
      "Material UI",
      "HTML & CSS",
      "Node.js",
      "Express.js",
      "FastAPI",
      "Python",
      "REST APIs",
      "WebSockets",
      "JWT Auth",
    ],
  },
  {
    group: "AI",
    note: "Agents & LLM apps",
    items: [
      "Agentic AI",
      "Multi-Agent Systems",
      "LangGraph",
      "LangChain",
      "OpenAI API",
      "RAG",
      "ChromaDB",
      "Prompt Engineering",
    ],
    featured: ["Agentic AI", "Multi-Agent Systems"],
  },
  {
    group: "Cloud",
    note: "AWS & deployment",
    items: ["AWS", "Lambda", "S3", "Step Functions", "Vercel"],
  },
  {
    group: "Database & Tools",
    note: "Data & workflow",
    items: ["PostgreSQL", "MongoDB", "SQL", "Git", "GitHub", "npm", "Yarn", "Agile", "Jira"],
  },
];

export const nav = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];
