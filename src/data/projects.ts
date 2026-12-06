export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  year: string;
  stack: string[];
  headline: string;
  description: string;
  features: string[];
  metrics?: { label: string; value: string };
  image: string;
  imageFit?: "cover" | "contain";
  githubUrl?: string;
  liveUrl?: string;
  accentColor?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "aayojan",
    number: "01",
    title: "Aayojan",
    category: "Event Management Platform",
    year: "2026",
    stack: ["React.js", "Node.js", "Express", "MongoDB", "Socket.IO", "JWT"],
    headline: "Intelligent guest directory management, dynamic passcodes, and RSVP coordination.",
    description:
      "A production-grade event platform engineered during internship at Vkaps Technology. Empowers organizers to manage large guest lists with bulk CSV upload, automated invitation links, unique passcodes, and multi-host permissions.",
    features: [
      "Guest Management",
      "Invitations & RSVP",
      "Bulk CSV Upload",
      "Multi-Host Access",
    ],
    image: "/images/projects/aayojan-namaste.png",
    imageFit: "contain",
    githubUrl: "https://github.com/vkapsitsolutions/aayojan_backend_mern",
    accentColor: "#e97f61",
  },
  {
    id: "kiaan-saas",
    number: "02",
    title: "Resource Booking SaaS",
    category: "Multi-Tenant Enterprise SaaS",
    year: "2026",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.IO", "JWT"],
    headline: "Multi-tenant resource scheduling, real-time socket conflict prevention, and RBAC.",
    description:
      "A multi-tenant platform that helps organizations manage and book shared office resources like desks and meeting rooms. Users can check availability, reserve time slots, and get real-time booking updates while preventing double bookings.",
    features: [
      "Multi-Tenant Architecture",
      "Real-Time Booking with Socket.IO",
      "Resource & Desk Management",
      "Booking Conflict Prevention",
      "JWT Authentication & RBAC",
    ],
    metrics: { label: "Live System", value: "Render Production" },
    image: "/images/projects/resource-booking-saas.png",
    githubUrl: "https://github.com/priyanshu0093",
    liveUrl: "https://boiler-plate-4cc3.onrender.com",
    accentColor: "#e97f61",
  },
  {
    id: "a-una-milla",
    number: "03",
    title: "A Una Milla",
    category: "Flight Rewards & Savings Optimizer",
    year: "2026",
    stack: ["React 19", "Vite", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Mongoose", "Vitest"],
    headline: "Compare cash fares with reward-point redemptions and discover smarter ways to save on air travel.",
    description:
      "A full-stack travel platform that helps users find flight options, compare cash fares with reward-point redemptions, and discover smarter ways to save on air travel.",
    features: [
      "Flight Search: Search one-way, round-trip, and multi-city flights.",
      "Savings Calculator: Compare cash fares with reward-point redemption values.",
      "Points Shortfall: Calculate additional points needed for a reward booking.",
      "Saved Trips: Save flight itineraries and access previous searches.",
    ],
    metrics: { label: "Live Deployment", value: "Vercel Live" },
    image: "/images/projects/a-una-milla.jpg",
    githubUrl: "https://github.com/priyanshu0093/hackathon-1-Idea-2-Priyanshu-Kumawat",
    liveUrl: "https://hackathon-1-idea-2-priyanshu-kumawa.vercel.app/",
    accentColor: "#e97f61",
  },
  {
    id: "playmate",
    number: "04",
    title: "PlayMate",
    category: "Sports Matchmaking & Turf Booking Platform",
    year: "2026",
    stack: ["React", "Vite", "Node.js", "Express.js", "PostgreSQL", "JWT", "Server-Sent Events (SSE)"],
    headline: "Connect players and venue owners with secure authentication, real-time updates, and reliable turf booking.",
    description:
      "A full-stack sports platform that helps players find teammates, discover sports venues, and book turf slots. It connects players and venue owners through a centralized platform with secure authentication, real-time updates, and reliable booking management.",
    features: [
      "Player Matchmaking: Find players by sport and location.",
      "Turf Booking: Discover venues and reserve available slots.",
      "Smart Booking: Prevent double bookings with database-level safeguards.",
      "Real-Time & Secure Access: Live updates with JWT-based role authentication.",
    ],
    metrics: { label: "Live Deployment", value: "Vercel Live" },
    image: "/images/projects/playmate.jpg",
    githubUrl: "https://github.com/priyanshu0093/hackathon-2-playMate-Priyanshu-Kumawat",
    liveUrl: "https://hackathon-2-play-mate-priyanshu-kum.vercel.app/",
    accentColor: "#d6c8b2",
  },
  {
    id: "job-portal",
    number: "05",
    title: "Job Portal",
    category: "Full-Stack Job Recruitment Platform",
    year: "2026",
    stack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redux Toolkit",
      "JWT",
      "Tailwind CSS",
      "Cloudinary",
    ],
    headline: "Full-stack recruitment platform connecting job seekers and recruiters with RBAC and file uploads.",
    description:
      "A web-based platform connecting job seekers with recruiters. Job seekers can explore job opportunities and apply for positions, while recruiters can manage job listings and handle applications through a dedicated interface.",
    features: [
      "Job Seeker & Recruiter Roles",
      "Secure Authentication with JWT",
      "Job Posting & Management",
      "Job Search & Applications",
      "Role-Based Access Control (RBAC)",
      "File Upload Integration",
    ],
    image: "/images/projects/job-portal.png",
    imageFit: "contain",
    githubUrl: "https://github.com/priyanshu0093",
    accentColor: "#e97f61",
  },
  {
    id: "taskflow",
    number: "06",
    title: "TaskFlòw",
    category: "Team Collaboration & Task Management Platform",
    year: "2026",
    stack: ["Next.js", "NestJS", "MongoDB", "Redis", "Socket.IO", "BullMQ", "JWT", "S3"],
    headline: "Team collaboration, Kanban task workflows, real-time sync via WebSockets, and BullMQ job automation.",
    description:
      "A full-stack productivity platform that helps teams organize projects, manage tasks, track progress, and collaborate through real-time updates and role-based access.",
    features: [
      "Task Management: Organize tasks with Kanban boards, filters, priorities, and deadlines.",
      "Team Collaboration: Manage teams, projects, roles, comments, and file attachments.",
      "Real-Time Sync: Keep team members updated instantly using WebSockets.",
      "Automated Workflows: Schedule email reminders and manage secure task updates.",
    ],
    image: "/images/projects/taskflow-board.jpg",
    githubUrl: "https://github.com/vkapsitsolutions/i-taskflow-priyanshu",
    accentColor: "#e97f61",
  },
  {
    id: "ai-voice-assistant",
    number: "07",
    title: "AI Voìce Assistant",
    category: "AI-Powered Voice Assistant",
    year: "2026",
    stack: [
      "React 19",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Groq AI",
      "JWT",
      "Cloudinary",
      "Web Speech API",
    ],
    headline: "Personalized multilingual conversational AI voice assistant with voice and text commands.",
    description:
      "A full-stack AI voice assistant that understands voice and text commands, responds intelligently, and helps users perform everyday tasks through a personalized, multilingual conversational experience.",
    features: [
      "Voice Assistant: Control through voice and text commands with speech responses.",
      "Multilingual AI: Understand and respond in English, Hindi, and Hinglish.",
      "Smart Commands: Process search, YouTube, weather, and application-related requests.",
      "Personalization & History: Customize assistant settings and revisit saved conversations.",
    ],
    image: "/images/projects/ai-voice-assistant-hero.jpg",
    githubUrl: "https://github.com/priyanshu0093/jarvis",
    accentColor: "#e97f61",
  },
  {
    id: "windy",
    number: "08",
    title: "Windy",
    category: "Weather Intelligence Platform",
    year: "2026",
    stack: [
      "React",
      "Vite",
      "Zustand",
      "React Query",
      "Open-Meteo API",
      "Leaflet",
      "COBE",
      "Netlify",
    ],
    headline:
      "Real-time weather updates, 3D global temperature explorer, AQI insights, and personalized forecasts.",
    description:
      "A full-stack weather platform that provides real-time weather updates, accurate forecasts, air quality insights, and interactive global weather exploration. It combines location intelligence, personalized preferences, and weather analytics to deliver a seamless experience.",
    features: [
      "Global Location Search: Discover cities, villages, tehsils, and districts with GPS-based location detection.",
      "Live Weather Intelligence: Access real-time weather, 24-hour forecasts, 7-day outlooks, and 46-day calendar data.",
      "Interactive Weather Explorer: Explore global temperatures using a 3D globe and interactive map.",
      "Air Quality & Alerts: Monitor AQI, pollutants, rain predictions, and severe weather alerts.",
      "Personalized Experience: Save home locations and preferences with bilingual support and light/dark themes.",
    ],
    metrics: { label: "Live Deployment", value: "Netlify Live" },
    image: "/images/projects/windy-weather.jpg",
    liveUrl: "https://comfy-bunny-aec4e9.netlify.app/",
    accentColor: "#e97f61",
  },
];
