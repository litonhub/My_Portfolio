export const SKILLS = [
  { name: "HTML5", icon: "🌐", level: 98, category: "frontend" },
  { name: "CSS3", icon: "🎨", level: 95, category: "frontend" },
  { name: "JavaScript", icon: "⚡", level: 95, category: "frontend" },
  { name: "React.js", icon: "⚛️", level: 92, category: "frontend" },
  { name: "Next.js", icon: "▲", level: 88, category: "frontend" },
  { name: "Tailwind CSS", icon: "🌬️", level: 93, category: "frontend" },
  { name: "Bootstrap", icon: "🅱️", level: 90, category: "frontend" },
  { name: "TypeScript", icon: "📘", level: 82, category: "frontend" },

  { name: "Node.js", icon: "🟩", level: 88, category: "backend" },
  { name: "Express.js", icon: "🚂", level: 86, category: "backend" },
  { name: "REST APIs", icon: "🔗", level: 92, category: "backend" },
  { name: "GraphQL", icon: "◉", level: 72, category: "backend" },

  { name: "MongoDB", icon: "🍃", level: 85, category: "database" },
  { name: "Firebase", icon: "🔥", level: 80, category: "database" },
  { name: "PostgreSQL", icon: "🐘", level: 75, category: "database" },
  { name: "Redis", icon: "🔴", level: 65, category: "database" },

  { name: "Git & GitHub", icon: "🐙", level: 95, category: "tools" },
  { name: "Postman", icon: "📮", level: 90, category: "tools" },
  { name: "Docker", icon: "🐳", level: 70, category: "tools" },
  { name: "AWS", icon: "☁️", level: 65, category: "tools" },
];

export const SERVICES = [
  {
    icon: "⚛️",
    title: "Frontend Development",
    desc: "Building pixel-perfect, high-performance UIs with React, Next.js, and modern CSS frameworks.",
    num: "01",
  },
  {
    icon: "🖥️",
    title: "Full Stack Development",
    desc: "End-to-end application development from database design to polished user interfaces.",
    num: "02",
  },
  {
    icon: "📱",
    title: "Responsive Web Design",
    desc: "Mobile-first, fully responsive designs that look and feel great on every device and screen size.",
    num: "03",
  },
  {
    icon: "🔗",
    title: "API Development",
    desc: "Designing and building RESTful & GraphQL APIs with Node.js and Express for scalable architectures.",
    num: "04",
  },
  {
    icon: "🔐",
    title: "Authentication Systems",
    desc: "Secure JWT, OAuth2, and Firebase Auth implementations with role-based access control.",
    num: "05",
  },
  {
    icon: "🗄️",
    title: "Database Integration",
    desc: "MongoDB, PostgreSQL, and Firebase data modeling, optimization, and integration services.",
    num: "06",
  },
  {
    icon: "⚡",
    title: "Performance Optimization",
    desc: "Lighthouse-optimized applications with lazy loading, code splitting, and CDN strategies.",
    num: "07",
  },
];

export const PROJECTS = [
  {
    emoji: "🛒",
    category: "fullstack",
    label: "Full Stack",
    title: "ShopFlow — E-Commerce Platform",
    desc: "A production-ready e-commerce platform with real-time inventory, Stripe payments, and admin dashboard.",
    stack: ["Next.js", "Node.js", "MongoDB", "Stripe", "Redux"],
    stars: "⭐ 234",
    featured: true,
    bg: "from-slate-900 via-blue-950 to-slate-950",
  },

  {
    emoji: "💬",
    category: "fullstack",
    label: "Full Stack",
    title: "ConnectHub — Real-time Chat",
    desc: "Feature-rich messaging app with Socket.io, encryption, file sharing, and video calls.",
    stack: ["React", "Socket.io", "Node.js", "MongoDB"],
    stars: "⭐ 187",
    bg: "from-black via-purple-950 to-slate-950",
  },

  {
    emoji: "📊",
    category: "frontend",
    label: "Frontend",
    title: "AnalyticsPro — Dashboard",
    desc: "Beautiful analytics dashboard with real-time data, charts, dark mode, and CSV export.",
    stack: ["React", "D3.js", "Tailwind", "Firebase"],
    stars: "⭐ 156",
    bg: "from-slate-900 via-emerald-950 to-black",
  },

  {
    emoji: "🤖",
    category: "fullstack",
    label: "Full Stack",
    title: "AskAI — AI Assistant",
    desc: "GPT-powered AI assistant with conversation memory and multi-model support.",
    stack: ["Next.js", "OpenAI API", "PostgreSQL", "Prisma"],
    stars: "⭐ 412",
    bg: "from-purple-950 via-slate-950 to-blue-950",
  },

  {
    emoji: "📝",
    category: "fullstack",
    label: "Full Stack",
    title: "TaskFlow — Project Manager",
    desc: "Notion-inspired project management tool with kanban boards and collaboration.",
    stack: ["React", "Express", "MongoDB", "JWT"],
    stars: "⭐ 98",
    bg: "from-yellow-950 via-orange-950 to-black",
  },

  {
    emoji: "🎵",
    category: "frontend",
    label: "Frontend",
    title: "SoundWave — Music Player",
    desc: "Spotify-inspired music streaming UI with playlist management and visualizer.",
    stack: ["React", "Web Audio API", "Framer Motion"],
    stars: "⭐ 143",
    bg: "from-blue-950 via-pink-950 to-black",
  },
];

export const EXPERIENCE = [
  {
    date: "2023 — Present",
    title: "Senior Full Stack Engineer",
    org: "TechCorp Inc., San Francisco",
    desc: "Leading a team of developers building scalable SaaS applications.",
  },

  {
    date: "2021 — 2023",
    title: "Full Stack Developer",
    org: "StartupXYZ, Remote",
    desc: "Built products from scratch using React, Next.js, and Node.js.",
  },

  {
    date: "2020 — 2021",
    title: "Frontend Developer",
    org: "Digital Agency Pro",
    desc: "Delivered multiple client projects and responsive interfaces.",
  },

  {
    date: "2019 — 2020",
    title: "Junior Web Developer",
    org: "FreelanceHub",
    desc: "Worked on freelance projects and modern web applications.",
  },
];

export const EDUCATION = [
  {
    date: "2015 — 2019",
    title: "B.S. Computer Science",
    org: "UC Berkeley",
    desc: "Specialized in Software Engineering and distributed systems.",
  },

  {
    date: "2019",
    title: "Full Stack Web Development",
    org: "App Academy Bootcamp",
    desc: "Intensive full stack engineering program.",
  },

  {
    date: "2022",
    title: "AWS Solutions Architect",
    org: "Amazon Web Services",
    desc: "Certified AWS cloud solutions architect.",
  },

  {
    date: "2023",
    title: "Advanced React Patterns",
    org: "Frontend Masters",
    desc: "Advanced React, TypeScript, and optimization techniques.",
  },
];

export const TESTIMONIALS = [
  {
    text: "Alex delivered our platform ahead of schedule with exceptional quality.",
    name: "Sarah Chen",
    role: "CTO, ShopDirect",
    initials: "SC",
    stars: 5,
  },

  {
    text: "Working with Alex was a game-changer for our startup.",
    name: "Marcus Johnson",
    role: "Founder, TechLaunch",
    initials: "MJ",
    stars: 5,
  },

  {
    text: "Exceptional React skills and a true professional.",
    name: "Emma Rodriguez",
    role: "Product Lead",
    initials: "ER",
    stars: 5,
  },

  {
    text: "Outstanding full stack expertise and communication.",
    name: "David Park",
    role: "Engineering Manager",
    initials: "DP",
    stars: 5,
  },
];

export const GITHUB_STATS = [
  {
    icon: "📦",
    num: "84",
    label: "Repositories",
  },

  {
    icon: "⭐",
    num: "1.2K",
    label: "Total Stars",
  },

  {
    icon: "🔀",
    num: "340",
    label: "Contributions",
  },

  {
    icon: "👥",
    num: "280",
    label: "Followers",
  },
];

export const LANGUAGES = [
  {
    name: "JavaScript",
    pct: "42%",
    color: "#f7df1e",
  },

  {
    name: "TypeScript",
    pct: "28%",
    color: "#3178c6",
  },

  {
    name: "Python",
    pct: "12%",
    color: "#3572A5",
  },

  {
    name: "CSS",
    pct: "10%",
    color: "#563d7c",
  },

  {
    name: "HTML",
    pct: "5%",
    color: "#e34c26",
  },

  {
    name: "Shell",
    pct: "3%",
    color: "#89e051",
  },
];

export const TYPEWRITER_TEXTS = [
  "Full Stack Developer",
  "React Specialist",
  "Node.js Engineer",
  "UI/UX Enthusiast",
  "Open Source Dev",
];
