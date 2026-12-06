export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  stack: string;
  projectName?: string;
  projectSlug?: string;
  liveUrl?: string;
  description: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  grade: string;
  location: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  detail?: string;
  link?: string;
}

export const PERSONAL_INFO = {
  name: "Priyanshu",
  fullName: "Priyanshu Kumawat",
  role: "Full Stack Developer",
  subRole: "MERN Stack Specialist",
  tagline: "I design and build digital products for a living.",
  secondaryTagline: "Turning ideas into functional experiences.",
  email: "priyanshukumawat207@gmail.com",
  phone: "+91 7974778481",
  location: "Indore, Madhya Pradesh, India",
  github: "https://github.com/priyanshu0093",
  linkedin: "https://linkedin.com/in/priyanshu-kumawat-829501320",
  leetcode: "https://leetcode.com/u/ZwTq2z7rMh/",
  resumePath: "/resume.pdf",
};

export const ABOUT_CONTENT = {
  headlinePart1: "Developer",
  headlinePart2: "by profession.",
  subHeadlinePart1: "Problem solver",
  subHeadlinePart2: "by ambition.",
  introParagraph:
    "I am Priyanshu Kumawat, a B.Tech Computer Science student and MERN Full Stack Developer based in Indore, Madhya Pradesh.",
  philosophyParagraph1:
    "I believe great software is built where thoughtful design meets solid engineering. My experience spans SaaS platforms, real-time applications, event management systems, and secure backend architectures.",
  philosophyParagraph2:
    "I enjoy going beyond writing code — understanding problems, designing solutions, and turning complex workflows into seamless digital experiences.",
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "vkaps",
    role: "Full Stack Developer Intern",
    company: "Vkaps Technology",
    period: "Sep – Nov 2026",
    stack: "MERN · Socket.IO · REST APIs",
    projectName: "Aayojan",
    projectSlug: "/projects/aayojan",
    description: [
      "Built core guest coordination, invitations, and live RSVP tracking modules for Aayojan.",
      "Engineered the Family & Guest Directory with reusable lists, grouping, and bulk CSV import.",
      "Added passwordless OTP login, Event IDs/passcodes, and multi-tenant Co-Host delegation.",
    ],
  },
  {
    id: "kiaan",
    role: "Full Stack Developer Intern",
    company: "Kiaan Technology",
    period: "July – Aug 2026",
    stack: "MERN · JWT · Socket.IO · RBAC",
    projectName: "Resource Booking SaaS",
    projectSlug: "/projects/kiaan-saas",
    liveUrl: "https://boiler-plate-4cc3.onrender.com",
    description: [
      "Built a multi-tenant SaaS platform for scalable organizational room and desk scheduling.",
      "Implemented real-time Socket.IO availability sync and automated conflict prevention.",
      "Secured backend endpoints with stateless JWT auth and granular role-based access (RBAC).",
    ],
  },
];

export const EDUCATION: EducationItem = {
  institution: "Institute of Engineering & Science, IPS Academy",
  degree: "B.Tech in Computer Science and Engineering",
  period: "2023 – 2027",
  grade: "CGPA: 7.6 / 10.0",
  location: "Indore, Madhya Pradesh",
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Full Stack Development (MERN Stack)",
    issuer: "Apna College",
    detail: "Comprehensive full stack specialization covering React, Node.js, Express, and MongoDB.",
  },
  {
    title: "Data Structures & Algorithms",
    issuer: "Physics Wallah",
    detail: "Algorithmic problem solving and data structures; 100+ problems solved across LeetCode.",
    link: "https://leetcode.com/u/ZwTq2z7rMh/",
  },
  {
    title: "Vkaps Hackathon Finalist",
    issuer: "Vkaps Hackathon (October 2026)",
    detail: "Built and deployed A Una Milla and PlayMate under 48-hour sprint deadlines.",
  },
];

