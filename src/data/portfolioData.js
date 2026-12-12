export const personalInfo = {
  name: "Tanay Umre",
  handle: "TanayUmre",
  role: "Full-Stack Developer & Problem Solver",
  tagline: "I write fast APIs in FastAPI, reactive interfaces in React, and solve algorithmic puzzles in C++ that make my brain hurt.",
  shortBio: "Hey! I'm Tanay — a developer who genuinely enjoys both sides of software: shipping real web/desktop tools and grinding timed algorithm contests.",
  email: "tanayumre@gmail.com",
  location: "India",
  status: "Available for internships, full-time roles & collaborations",
  resumeUrl: "#", // Replace with your Google Drive link or /resume.pdf in public/
  now: [
    { label: "Latest Build", text: "JobCurrent: India-centric AI career discovery platform (FastAPI + React + Groq)" },
    { label: "Grinding", text: "CP-31 sheet in C++ (targeting 1400+ on Codeforces)" },
    { label: "Building", text: "Full-stack web architectures with FastAPI, React, PostgreSQL & AI" },
    { label: "Milestone", text: "Solved 1100+ LeetCode problems; Knight badge with 1870 peak rating" }
  ],
  socials: {
    github: "https://github.com/TanayUmre",
    linkedin: "https://www.linkedin.com/in/tanay-umre/",
    leetcode: "https://leetcode.com/u/TANAY_UMRE/",
    codeforces: "https://codeforces.com/profile/TANAY1235",
    codechef: "https://www.codechef.com/users/tu1235",
    atcoder: "https://atcoder.jp/users/tu1235",
    hackerrank: "https://www.hackerrank.com/tanayumre",
    codolio: "https://codolio.com/profile/NOOBCODE",
  }
};

export const codingStats = [
  {
    id: "leetcode",
    platform: "LeetCode",
    handle: "TANAY_UMRE",
    rank: "Knight",
    rating: "1870",
    numericRating: 1870,
    percentile: "Top ~5% globally",
    detail: "1100+ problems solved across Dynamic Programming, Graphs, Binary Search, and Trees.",
    link: "https://leetcode.com/u/TANAY_UMRE/",
    color: "#F59E0B",
    badge: "Knight · 1870"
  },
  {
    id: "codechef",
    platform: "CodeChef",
    handle: "tu1235",
    rank: "3-Star Coder",
    rating: "1654",
    numericRating: 1654,
    percentile: "Division 2 Regular",
    detail: "Solving under tight contest clocks with greedy strategies, combinatorics, and number theory.",
    link: "https://www.codechef.com/users/tu1235",
    color: "#A855F7",
    badge: "3-Star · 1654"
  },
  {
    id: "codeforces",
    platform: "Codeforces",
    handle: "TANAY1235",
    rank: "Pupil",
    rating: "1315",
    numericRating: 1315,
    percentile: "Div. 2 & Div. 3",
    detail: "Active competitor focused on constructive algorithms, speed, and edge-case precision.",
    link: "https://codeforces.com/profile/TANAY1235",
    color: "#10B981",
    badge: "Pupil · 1315"
  },
  {
    id: "atcoder",
    platform: "AtCoder",
    handle: "tu1235",
    rank: "Brown",
    rating: "712",
    numericRating: 712,
    percentile: "ABC Rounds",
    detail: "Weekend AtCoder Beginner Contests emphasizing clean mathematical proofs and state DP.",
    link: "https://atcoder.jp/users/tu1235",
    color: "#D97706",
    badge: "Brown · 712"
  },
  {
    id: "hackerrank",
    platform: "HackerRank",
    handle: "tanayumre",
    rank: "Gold Badges",
    rating: "5★ C++ & SQL",
    numericRating: null,
    percentile: "Multi-Domain Certified",
    detail: "5 Stars in C++, 5 Stars in SQL, 4 Stars in C, 3 Stars in Python & Problem Solving.",
    link: "https://www.hackerrank.com/tanayumre",
    color: "#0EA5E9",
    badge: "5★ C++ / SQL"
  }
];

export const cpTopics = [
  { name: "Dynamic Programming", count: "State Transitions & Bitmask" },
  { name: "Graphs & Trees", count: "BFS/DFS, Dijkstra & DSU" },
  { name: "Binary Search", count: "Monotonic & Answer Space" },
  { name: "Two Pointers & Prefix", count: "Sliding Window & Subarrays" },
  { name: "Number Theory", count: "Modular Arithmetic & Sieves" },
  { name: "Greedy Algorithms", count: "Exchange Arguments & Heaps" }
];

export const skillCategories = [
  {
    category: "Languages",
    description: "Core programming foundations",
    skills: [
      { name: "C++", level: "Primary for CP & DSA", usedIn: ["CP-31 Sheet", "1100+ LeetCode Solutions"] },
      { name: "Python", level: "APIs, Scripting & Data", usedIn: ["JobCurrent", "URL Shortener", "Sales Analysis"] },
      { name: "JavaScript", level: "ES6+, React & Frontend", usedIn: ["JobCurrent", "Chef AI", "Pomodoro", "Tenzies"] },
      { name: "SQL", level: "Relational Queries & Joins", usedIn: ["JobCurrent", "URL Shortener", "HackerRank 5★"] },
      { name: "C", level: "Memory & Pointers", usedIn: ["Systems Foundations"] }
    ]
  },
  {
    category: "Backend & Systems",
    description: "Resilient APIs & data models",
    skills: [
      { name: "FastAPI", level: "Async REST & OpenAPI", usedIn: ["JobCurrent", "URL Shortener"] },
      { name: "PostgreSQL", level: "Neon, Supabase & Indices", usedIn: ["JobCurrent", "URL Shortener"] },
      { name: "SQLAlchemy", level: "ORM & Query Builder", usedIn: ["URL Shortener"] },
      { name: "Alembic", level: "Schema Migrations", usedIn: ["URL Shortener"] },
      { name: "Pydantic", level: "Strict Validation", usedIn: ["JobCurrent", "URL Shortener"] },
      { name: "JWT Auth", level: "Stateless Auth & Hashing", usedIn: ["URL Shortener"] },
      { name: "Flask", level: "Lightweight Microservices", usedIn: ["Web Prototypes"] }
    ]
  },
  {
    category: "Frontend & Desktop",
    description: "Responsive & native interfaces",
    skills: [
      { name: "React", level: "React 19, Hooks & Transitions", usedIn: ["JobCurrent", "URL Shortener", "Chef AI", "Tenzies"] },
      { name: "Vite", level: "Fast Bundling & HMR", usedIn: ["JobCurrent", "Chef AI", "Tenzies", "Portfolio"] },
      { name: "Electron", level: "Desktop Windowing", usedIn: ["Pomodoro Desktop App"] },
      { name: "Modern CSS", level: "Grid, Tokens & Motion", usedIn: ["URL Shortener", "Chef AI", "Portfolio"] },
      { name: "Tailwind CSS", level: "Utility Design Systems", usedIn: ["JobCurrent"] }
    ]
  },
  {
    category: "DevOps & Cloud",
    description: "Automation & shipping",
    skills: [
      { name: "Git & GitHub", level: "Workflows & Code Review", usedIn: ["All Repositories"] },
      { name: "GitHub Actions", level: "CI/CD & Scheduled Cron", usedIn: ["URL Shortener"] },
      { name: "Supabase", level: "Managed Postgres & RLS", usedIn: ["JobCurrent"] },
      { name: "Render", level: "API & Web PaaS Hosting", usedIn: ["URL Shortener"] },
      { name: "Vercel", level: "Frontend Edge Hosting", usedIn: ["JobCurrent", "Tenzies Game"] },
      { name: "Linux / Bash", level: "CLI & Shell Tooling", usedIn: ["Dev Environment"] }
    ]
  },
  {
    category: "AI & Data Tools",
    description: "Applied LLMs & analytics",
    skills: [
      { name: "Groq API", level: "LLaMA 3.3 70B JSON Mode", usedIn: ["JobCurrent"] },
      { name: "Hugging Face API", level: "Inference & Prompts", usedIn: ["Chef AI"] },
      { name: "Qwen LLMs", level: "Structured Generation", usedIn: ["Chef AI"] },
      { name: "Pandas & NumPy", level: "Cleaning & Statistics", usedIn: ["E-Commerce Sales Analysis"] },
      { name: "Matplotlib", level: "Exploratory Charts", usedIn: ["E-Commerce Sales Analysis"] }
    ]
  }
];

export const projects = [
  {
    id: "job-current",
    title: "JobCurrent — AI Career Discovery Platform",
    category: "fullstack",
    categories: ["fullstack", "ai"],
    tagline: "India-centric tech job engine with deterministic academic qualification matching, Groq AI extraction, and daily email digests.",
    story: "Early-career tech job hunting in India is full of noise: vague eligibility criteria, outdated postings, and overseas roles with irrelevant visa barriers. I built JobCurrent by combining modern AI-assisted vibe coding with strict full-stack engineering—architecting a FastAPI backend with a 20/20 passing Pytest suite, deterministic CGPA/batch/branch matching rules, Groq LLaMA 3.3 70B structured extraction, and a live React + Vite frontend connected to Supabase PostgreSQL and Resend automated email digests.",
    featured: true,
    badge: "Vibe Coded with AI",
    tech: ["FastAPI", "React", "Supabase PostgreSQL", "Groq AI (LLaMA 3.3)", "Tailwind CSS", "Resend API", "Pytest", "Vercel"],
    pipeline: [
      { step: "Multi-Source Collectors", detail: "Jobvetta, Greenhouse & Lever" },
      { step: "SHA-256 Normalizer", detail: "India filter & deduplication" },
      { step: "Groq LLaMA 3.3 70B", detail: "JSON criteria extraction" },
      { step: "Eligibility Engine", detail: "CGPA, batch & branch match" },
      { step: "Supabase + Resend", detail: "React UI & morning digest" }
    ],
    highlights: [
      "Deterministic academic qualification engine: matches candidate CGPA, graduation batch (2025/2026), and branch with clear eligibility tags.",
      "Automated multi-source ingestion pipeline: crawls verified company boards with SHA-256 description fingerprint deduplication.",
      "High-throughput Groq AI parsing: LLaMA 3.3 70B structured JSON extraction paired with deterministic regex fallbacks.",
      "Automated morning digests: schedules and delivers personalized HTML job summaries via the Resend API.",
      "Verified reliability: 20/20 passing Pytest test suite, decoupled architecture, and live React deployment on Vercel."
    ],
    liveUrl: "https://frontend-tawny-psi-86.vercel.app/",
    githubUrl: "https://github.com/TanayUmre/JobCurrent",
    demoNote: "Live app features India-specific tech roles, city filters, and application tracking."
  },
  {
    id: "url-shortener",
    title: "Full-Stack URL Shortener & Analytics",
    category: "fullstack",
    categories: ["fullstack"],
    tagline: "Custom short links with JWT auth, click tracking, and automated GitHub Actions garbage collection.",
    story: "I wanted to understand how Bitly works under the hood — how collisions are handled, how custom aliases validate cleanly, and how to expire old URLs without slowing down PostgreSQL. I built this full-stack app with FastAPI and React, set up Alembic migrations, and hooked up a GitHub Actions cron job to automatically purge 30-day expired links.",
    featured: true,
    tech: ["FastAPI", "React", "PostgreSQL (Neon)", "SQLAlchemy", "Alembic", "JWT", "GitHub Actions", "Render"],
    pipeline: [
      { step: "React Router UI", detail: "Auth, dashboard & toast state" },
      { step: "FastAPI + JWT", detail: "pwdlib auth & Pydantic checks" },
      { step: "Alembic + Neon DB", detail: "Relational URLs & 20-link quota" },
      { step: "GitHub Actions Cron", detail: "Scheduled 30-day expiry cleanup" }
    ],
    highlights: [
      "JWT user auth with bcrypt password hashing (pwdlib) and password-change flows",
      "Custom alias reservation engine & real-time click-count analytics dashboard",
      "Automated 30-day URL expiration via scheduled GitHub Actions cron workflows",
      "Schema migrations via Alembic connected to serverless Neon PostgreSQL",
      "Decoupled production deployments on Render (FastAPI backend + React frontend)"
    ],
    liveUrl: "https://urlshortener-frontend-1uyh.onrender.com",
    apiUrl: "https://urlshortener-api-jra0.onrender.com",
    githubUrl: "https://github.com/TanayUmre/URLShortner",
    demoNote: "Free Render backends spin down when idle and may take ~30s on first request."
  },
  {
    id: "chef-ai",
    title: "Chef AI — Smart Indian Recipe Assistant",
    category: "ai",
    categories: ["ai", "frontend"],
    tagline: "Turn leftover pantry ingredients into authentic regional Indian recipes using Hugging Face LLMs.",
    story: "Ever opened your fridge at 9 PM, saw two random vegetables, and had zero idea what to cook? I built Chef AI to solve that exact problem. You enter whatever ingredients you currently have at home, and the AI suggests a practical, authentic North, South, East, or West Indian recipe assuming common pantry staples like turmeric, oil, and onions.",
    featured: true,
    tech: ["React", "Vite", "Hugging Face Inference", "Qwen 2.5 7B", "CSS", "react-markdown"],
    pipeline: [
      { step: "Ingredient Tag Input", detail: "Dynamic home pantry list" },
      { step: "Prompt Engine", detail: "Regional Indian cuisine rules" },
      { step: "Qwen 2.5 7B Instruct", detail: "Hugging Face Inference API" },
      { step: "Markdown Renderer", detail: "Structured recipe & steps" }
    ],
    highlights: [
      "Zero-waste pantry algorithm that strictly prioritizes user-entered ingredients",
      "Prompt-tuned Qwen/Qwen2.5-7B-Instruct tailored for North, South, East & West Indian cooking",
      "Clean Markdown rendering for ingredients, proportions, and numbered cooking steps",
      "Fast, modular UI built with React and Vite"
    ],
    liveUrl: null,
    githubUrl: "https://github.com/TanayUmre/AI-Chef"
  },
  {
    id: "pomodoro-timer",
    title: "Minimalist Pomodoro Desktop App",
    category: "desktop",
    categories: ["desktop", "frontend"],
    tagline: "Distraction-free desktop focus timer featuring mathematical circular SVG rings and always-on-top mode.",
    story: "Browser-based focus timers always ended up lost in my 50 open Chrome tabs. So I built a native desktop app with Electron and React. It features an 'always-on-top' floating window that stays gently in the corner while I study or code, a circular SVG ring that calculates remaining time with geometry (2 * π * r), and a burst of confetti when a focus sprint finishes.",
    featured: true,
    tech: ["Electron", "React", "JavaScript", "SVG Geometry", "Canvas Confetti"],
    pipeline: [
      { step: "Electron BrowserWindow", detail: "alwaysOnTop & contextIsolation" },
      { step: "React Timer State", detail: "30m focus countdown hook" },
      { step: "SVG Circle Math", detail: "strokeDashoffset = 2πr · (1 - p)" },
      { step: "Canvas Confetti", detail: "Completion celebration" }
    ],
    highlights: [
      "Circular SVG ring calculated mathematically (dashoffset = circumference * (1 - progress))",
      "Native desktop window configured with alwaysOnTop distraction-free mode and context isolation",
      "Instant Dark / Light theme switcher with responsive centered layout",
      "Celebratory confetti reward animation upon session completion"
    ],
    liveUrl: null,
    githubUrl: "https://github.com/TanayUmre/Pomodoro-Timer"
  },
  {
    id: "tenzies-game",
    title: "Interactive Tenzies Dice Game",
    category: "frontend",
    categories: ["frontend"],
    tagline: "Fast-paced dice game with dynamic difficulty multipliers, millisecond timer, and persistent leaderboards.",
    story: "Took the classic dice-matching concept and leveled it up into a competitive, accessible web game. Added three difficulty tiers (8, 10, 12 dice), dynamic roll and time penalties, localStorage leaderboard persistence, automatic post-win focus management, and ARIA live screen-reader announcements.",
    featured: false,
    tech: ["React 19", "Vite 8", "JavaScript", "localStorage API", "ARIA Live", "Vercel"],
    pipeline: [
      { step: "Difficulty Engine", detail: "8 / 10 / 12 dice multipliers" },
      { step: "Millisecond Stopwatch", detail: "MM:SS.mmm live precision" },
      { step: "Score & Penalties", detail: "-20/s time & -100/roll" },
      { step: "localStorage Board", detail: "Top 3 scores & fewest rolls" }
    ],
    highlights: [
      "Three difficulty levels (8, 10, and 12 dice) with dynamic multiplier scoring",
      "Client-side persistent leaderboards saving top 3 lowest rolls and highest scores per mode",
      "Accessible design with keyboard navigation, post-win focus shift, and ARIA live announcements",
      "Deployed live on Vercel with code quality checked by Oxlint"
    ],
    liveUrl: "https://tenzies-game-tu.vercel.app/",
    githubUrl: "https://github.com/TanayUmre/Tenzies-Game"
  },
  {
    id: "cp-31",
    title: "CP-31 Sheet in C++",
    category: "competitive",
    categories: ["competitive"],
    tagline: "Systematic mastery of competitive programming paradigms across Codeforces rating ladders.",
    story: "Competitive programming is where I train my analytical muscles. This repo contains clean, optimized C++ implementations for the renowned CP-31 sheet (800 to 1600+ rating brackets) covering greedy algorithms, binary search, prefix sums, and dynamic programming.",
    featured: false,
    tech: ["C++", "STL", "Algorithms", "Data Structures", "Codeforces"],
    pipeline: [
      { step: "Rating Ladders", detail: "800 -> 1600+ Codeforces" },
      { step: "Core Paradigms", detail: "Greedy, Two Pointers, Binary Search" },
      { step: "Graphs & DP", detail: "Trees, BFS/DFS & state transitions" }
    ],
    highlights: [
      "Structured implementations covering Prefix Sums, Binary Search, Two Pointers, and DP",
      "Optimized runtime and memory complexities with clean C++ STL idioms"
    ],
    liveUrl: null,
    githubUrl: "https://github.com/TanayUmre/CP31_SHEET_IN_CPP"
  },
  {
    id: "ecommerce-sales-analysis",
    title: "E-Commerce Sales Data Analysis",
    category: "data",
    categories: ["data"],
    tagline: "Exploratory data analysis uncovering revenue patterns and purchasing habits using Python & Pandas.",
    story: "Analyzed an e-commerce sales dataset from Kaggle to understand what actually drives retail transactions. Cleaned inconsistent records, computed cohort purchasing frequencies, and visualized seasonal sales spikes.",
    featured: false,
    tech: ["Python", "Pandas", "NumPy", "Matplotlib", "Kaggle"],
    pipeline: [
      { step: "Kaggle Dataset", detail: "Raw e-commerce transactions" },
      { step: "Pandas & NumPy", detail: "Cleaning & feature engineering" },
      { step: "Matplotlib Visuals", detail: "Revenue & cohort curves" }
    ],
    highlights: [
      "Handled data cleaning, missing value imputation, and feature engineering",
      "Visualized revenue distributions, customer retention curves, and product trends"
    ],
    liveUrl: null,
    githubUrl: "https://github.com/TanayUmre/Ecommerce-Sales-Analysis"
  }
];
