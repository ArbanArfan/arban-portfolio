/**
 * Every word and fact on the site lives here.
 * Checked against Arban's career record on 25 December 2026.
 * Do not add numbers, employers, clients or technologies that he has not confirmed.
 * Employer work appears under Experience only, never as a project.
 */
export const site = {
  name: "Arban Arfan",
  role: "Software Engineer",
  location: "Lahore, Pakistan",
  email: "arban.arfan1@gmail.com",
  linkedin: "https://www.linkedin.com/in/arban-arfan",
  github: "https://github.com/ArbanArfan",
  /** The live address. VITE_SITE_URL overrides it at build time. */
  url: "https://arbanarfan.com",
  /** Change this when the content changes. Search engines read it. */
  updated: "2026-12-25",
  cv: "/Arban_Arfan_Software_Engineer_CV.pdf",
};

export const pages = {
  home: {
    title: "Arban Arfan | Software Engineer in Lahore, Pakistan",
    description: "Portfolio of Arban Arfan, a software engineer in Lahore, Pakistan, building web apps, AI automation and backend systems. See projects and get in touch.",
  },
  notFound: { title: "Page not found | Arban Arfan", description: "This page does not exist." },
};

export const nav = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export const hero = {
  greeting: "Hi, I’m",
  titles: ["Software Engineer", "Full Stack Developer", "AI Automation Engineer", "UI/UX Designer"],
  quote: "Very thorough and dedicated.",
  quoteBy: "Upwork client review",
  rating: "5.0",
  ratingNote: "on every completed client contract",
};

export const about = {
  title: "Software engineer, former junior chess champion",
  paragraphs: [
    "I’m a software engineer from Lahore, Pakistan. I build web applications, AI automations and the backend systems behind them, and I take them from the first idea to a live product.",
    "I studied Computer Science at FAST-NUCES in Islamabad and now work remotely with a UK-based team. I’ve also delivered projects for clients in the US, the UK and Saudi Arabia.",
    "Away from the keyboard, I won Pakistan’s national under-16 chess championship in 2019 and represented the country.",
  ],
  facts: [
    ["6+", "client projects delivered"],
    ["3", "countries my clients come from"],
    ["5.0", "rating on every completed contract"],
  ] as [string, string][],
};

export const services = [
  { image: "web", title: "Web development", text: "Fast, responsive websites and full-stack web apps, from the first screen to a live launch.", tools: "React, Next.js, Node.js, TypeScript" },
  { image: "ai", title: "AI and automation", text: "Chatbots, document search and workflows that take repetitive work off your team.", tools: "OpenAI API, RAG, LangGraph, n8n" },
  { image: "backend", title: "Backend and APIs", text: "Reliable services, databases and data pipelines, connected to the tools you already use.", tools: "Python, FastAPI, PostgreSQL, Kafka" },
  { image: "design", title: "UI/UX design", text: "Clear interfaces designed in Figma, then built exactly as designed.", tools: "Figma, HTML, CSS, JavaScript" },
];

/** 24 skills fill the 6 by 4 chessboard. */
export const skills: { name: string; group: string }[] = [
  { name: "Python", group: "Languages" }, { name: "TypeScript", group: "Languages" }, { name: "JavaScript", group: "Languages" }, { name: "SQL", group: "Languages" }, { name: "Java", group: "Languages" }, { name: "C++", group: "Languages" },
  { name: "React", group: "Frontend" }, { name: "Next.js", group: "Frontend" }, { name: "Tailwind", group: "Frontend" }, { name: "Figma", group: "Frontend" },
  { name: "Node.js", group: "Backend and data" }, { name: "FastAPI", group: "Backend and data" }, { name: "Kafka", group: "Backend and data" }, { name: "Flink", group: "Backend and data" }, { name: "Elastic", group: "Backend and data" }, { name: "Postgres", group: "Backend and data" }, { name: "MongoDB", group: "Backend and data" },
  { name: "OpenAI", group: "AI and automation" }, { name: "RAG", group: "AI and automation" }, { name: "LangGraph", group: "AI and automation" }, { name: "n8n", group: "AI and automation" },
  { name: "AWS", group: "Cloud and tools" }, { name: "Docker", group: "Cloud and tools" }, { name: "Git", group: "Cloud and tools" },
];

export type Job = { org: string; title: string; dates: string; place: string; points: string[]; stack: string[] };
export const experience: Job[] = [
  {
    org: "Zones IT Solutions",
    title: "Associate Engineer (Software), Digital Leadership Program",
    dates: "June 2026 to now",
    place: "Remote, UK-based team",
    points: [
      "Rotated from the Platform team to System Integration, covering both building software and getting it delivered.",
      "Designed and built event-driven data pipelines, with automated tests and documentation.",
      "Drove more than 50 user stories and 100 bug fixes to completion with teams in the UK, US, India and Brazil.",
    ],
    stack: ["Kafka", "Flink", "Elasticsearch", "PostgreSQL"],
  },
  {
    org: "Upwork",
    title: "Freelance Software and AI Automation Engineer",
    dates: "August 2025 to now",
    place: "Remote",
    points: [
      "Delivered more than six projects for clients in the US, UK and Saudi Arabia, from requirements to handover.",
      "Built a full-stack outreach platform over a 10-month contract.",
      "Earned a 5.0 rating on every completed contract.",
    ],
    stack: ["React", "Node.js", "Python", "OpenAI API", "n8n"],
  },
  {
    org: "NovaSphere Solutions",
    title: "AI/ML Intern",
    dates: "June to August 2025",
    place: "",
    points: ["Built document-processing workflows with RAG, n8n and the OpenAI API."],
    stack: ["RAG", "n8n", "OpenAI API"],
  },
];

export const education = {
  degree: "BS Computer Science",
  school: "FAST National University of Computer and Emerging Sciences, Islamabad",
  dates: "2022 to 2026",
  note: "Dean’s List in both final-year semesters",
  certificate: "AWS Academy Graduate, Cloud Foundations",
};

export type Category = "Client work" | "AI" | "Apps" | "Games and systems";
export type Project = {
  slug: string;
  title: string;
  category: Category;
  /** Panel colour: 0 peach, 1 navy, 2 sky, 3 blue. */
  tone: 0 | 1 | 2 | 3;
  /** One line on the card. */
  text: string;
  stack: string[];
  /** A screenshot from app/images, or a 3D cover. */
  shot?: string;
  phone?: string;
  cover?: string;
  live?: string;
  code?: string;
  video?: string;
  /** Projects with a page of their own. */
  page?: {
    role: string;
    about: string;
    features: string[];
    solved?: [problem: string, fix: string][];
    result: string;
    seoTitle: string;
    seoDescription: string;
  };
};

export const projects: Project[] = [
  {
    slug: "burhan-real-estate", title: "Burhan Real Estate", category: "Client work", tone: 0,
    text: "A property website for a Lahore agency, with an installment planner and appointment booking.",
    stack: ["React", "Cloudflare", "SEO"], shot: "burhan-desktop", phone: "burhan-mobile", live: "https://burhanrealestate.com",
    page: {
      role: "Design, development and launch",
      about: "Burhan Real Estate sells plots across several developments in Lahore and needed a website of its own. I turned the client’s brief into requirements, a design and a finished site.",
      features: ["Pages for five property developments, with a comparison table and map", "An installment planner that sends the estimate to WhatsApp", "Appointment booking, WhatsApp contact and an FAQ", "Pre-rendered pages, so there is no server to run or pay for"],
      result: "The site is live, and the server responds in about 50 ms, measured from Lahore in December 2026.",
      seoTitle: "Burhan Real Estate website in React | Arban Arfan",
      seoDescription: "Arban Arfan designed and built burhanrealestate.com, a fast React property website in Lahore with an installment planner and booking.",
    },
  },
  {
    slug: "outreach-platform", title: "Influencer Outreach Platform", category: "Client work", tone: 1,
    text: "Finds creators, looks up their contact details, writes each email and tracks the campaign.",
    stack: ["React", "Node.js", "MongoDB", "OpenAI API", "n8n"], cover: "outreach",
    page: {
      role: "Freelance full-stack engineer",
      about: "An Amazon seller needed one place to find creators, contact them and follow every campaign. I built the whole platform over a 10-month contract.",
      features: ["Six connected services: SerpAPI, Hunter.io, RapidAPI, DataForSEO, Apify and OpenAI", "AI that drafts each email and flags product reviews that may break policy", "Live progress in the browser over WebSockets", "Self-hosted n8n workflows in Docker, with a manual so the client can run it alone"],
      solved: [["Workflows broke after every import", "The database still held old version IDs. I traced the mismatch between two n8n tables and changed the import process."], ["The AI invented evidence", "I made evidence a required field in every answer and tightened the prompt."]],
      result: "Delivered over 10 months, rated 5.0 by the client, and handed over with full documentation.",
      seoTitle: "AI influencer outreach platform | Arban Arfan",
      seoDescription: "A full-stack outreach platform by Arban Arfan, built with React, Node.js, OpenAI and n8n to find creators and run email campaigns.",
    },
  },
  {
    slug: "saudiride", title: "SaudiRide", category: "Client work", tone: 2,
    text: "A transport booking platform for Saudi Arabia, with WhatsApp and email automation.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"], shot: "saudiride-desktop", phone: "saudiride-mobile", live: "https://saudiride.com",
    page: {
      role: "Freelance full-stack engineer",
      about: "SaudiRide offers chauffeur, airport and Umrah transport. I took the booking platform from a Figma design to production.",
      features: ["Service, fleet and pricing pages with online booking", "Booking messages over WhatsApp and email", "Search engine setup and deployment"],
      result: "The site is live. By my estimate, the automation cut the client’s admin work by about 60%.",
      seoTitle: "SaudiRide booking platform in Next.js | Arban Arfan",
      seoDescription: "Arban Arfan built SaudiRide, a Next.js transport booking platform with WhatsApp and email automation for a client in Saudi Arabia.",
    },
  },
  {
    slug: "prospek", title: "Prospek", category: "Client work", tone: 1,
    text: "A premium Shopify store for a wellness technology brand, built from scratch and ready to sell.",
    stack: ["Shopify", "E-commerce", "Theme design"], shot: "prospek-desktop", phone: "prospek-mobile", live: "https://prospekthera.com",
    page: {
      role: "Freelance Shopify developer",
      about: "Prospek sells a cordless light therapy cap and needed a store that felt as premium as the product. I built it from scratch, from the store structure to the launch.",
      features: ["A customized theme with a clean, modern look", "Product pages designed to lead visitors to a purchase", "A short, simple checkout", "Layouts that work as well on a phone as on a laptop", "Performance tuning, so pages load quickly"],
      result: "A live store that takes orders in the US and has room to grow.",
      seoTitle: "Prospek Shopify store for a wellness brand | Arban Arfan",
      seoDescription: "Arban Arfan built Prospek, a premium Shopify store for a wellness technology brand, with a customized theme, product pages and simple checkout.",
    },
  },
  {
    slug: "codefast-web", title: "CodeFAST Web", category: "Apps", tone: 3,
    text: "An e-learning platform with coding challenges, quizzes, leaderboards and a job portal.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"], shot: "codefast-web",
    live: "https://codefast-web-sigma.vercel.app/", code: "https://github.com/zakariya-srti/codefast-web",
    video: "https://www.linkedin.com/posts/arban-arfan-633790313_codefast-webdevelopment-softwareengineering-activity-7319127006514712576-KOH-/",
    page: {
      role: "Full-stack developer, team project",
      about: "CodeFAST helps students at FAST University practise programming and track how they are doing. This is the web version, built by a student team.",
      features: ["Coding challenges and quizzes", "Public profiles and leaderboards", "A job and internship portal for students", "An analytics dashboard for admins"],
      result: "A working full-stack platform, with a live demo and public code.",
      seoTitle: "CodeFAST web e-learning platform | Arban Arfan",
      seoDescription: "CodeFAST is a full-stack e-learning platform in React, Node.js and MongoDB, with coding challenges, quizzes and leaderboards for students.",
    },
  },
  {
    slug: "twinguard-ai", title: "TwinGuard AI", category: "AI", tone: 0,
    text: "Detects malware on hospital IoT networks in real time, using a digital twin of the gateway.",
    stack: ["Python", "XGBoost", "Zeek", "MQTT", "Unity"], cover: "twinguard",
    page: {
      role: "Final-year project, team of three",
      about: "Hospitals run many connected devices that are hard to protect. TwinGuard AI builds a digital twin of the network gateway and watches it for signs of malware.",
      features: ["A machine learning model that reads network traffic and system behaviour", "Live device data over MQTT", "A web dashboard for alerts", "A 3D hospital view built in Unity"],
      result: "Completed as our final-year project for the BS Computer Science degree at FAST-NUCES.",
      seoTitle: "TwinGuard AI, IoT malware detection | Arban Arfan",
      seoDescription: "TwinGuard AI detects malware on hospital IoT networks in real time with a digital twin and machine learning. A final-year project by Arban Arfan.",
    },
  },
  {
    slug: "codefast-desktop", title: "CodeFAST Desktop", category: "Apps", tone: 1,
    text: "The desktop version of CodeFAST. It won the Best Achiever Award in its university course.",
    stack: ["Java", "JavaFX", "MySQL"], shot: "codefast-desktop",
    page: {
      role: "Developer, course project",
      about: "The first CodeFAST was a desktop app for managing courses, students and assessments. It was built for the Software Design and Analysis course.",
      features: ["Course management and interactive lessons", "Quizzes, contests and assessments", "Student performance tracking", "Object-oriented design based on GRASP and Gang of Four patterns"],
      result: "It won the course’s Best Achiever Award for design, functionality and impact.",
      seoTitle: "CodeFAST desktop app in JavaFX | Arban Arfan",
      seoDescription: "CodeFAST Desktop is an e-learning app in Java, JavaFX and MySQL by Arban Arfan. It won the Best Achiever Award in its university course.",
    },
  },
  {
    slug: "lead-generation", title: "Lead Generation Pipeline", category: "AI", tone: 2,
    text: "Finds companies, verifies contact emails and drafts a personal message for each one.",
    stack: ["Python", "LLMs", "Gmail", "Google Sheets"], cover: "leads",
    page: {
      role: "Freelance automation engineer",
      about: "Finding good leads by hand is slow. This pipeline does the search, the checking and the first draft, and puts the results where the team already works.",
      features: ["Finds companies and fills in missing contact details", "Checks that each email address is real before using it", "Drafts a personal message with an LLM", "Syncs with Gmail and Google Sheets"],
      result: "Turns a manual research task into one automated run.",
      seoTitle: "AI lead generation pipeline in Python | Arban Arfan",
      seoDescription: "A Python and LLM pipeline by Arban Arfan that finds companies, verifies contact emails and drafts a personal message for each lead.",
    },
  },
  {
    slug: "civic-ai", title: "Civic AI", category: "AI", tone: 3,
    text: "A chatbot that answers questions from an organisation’s own content and captures leads.",
    stack: ["LangGraph", "RAG", "Python"], cover: "civic",
    page: {
      role: "Developer, Generative AI course",
      about: "Civic AI answers visitors’ questions using only the content it is given, so the answers stay on topic.",
      features: ["Looks up the right passage before it answers", "Guides the conversation through set steps with LangGraph", "Collects contact details when a visitor wants to hear more"],
      result: "Built for a Generative AI course at FAST-NUCES.",
      seoTitle: "Civic AI, a RAG chatbot in LangGraph | Arban Arfan",
      seoDescription: "Civic AI is a retrieval-augmented chatbot built by Arban Arfan with LangGraph. It answers questions from supplied content and captures leads.",
    },
  },
  { slug: "file-management", title: "File Management System", category: "Games and systems", tone: 2, text: "Stores, searches and retrieves files using AVL and red-black trees.", stack: ["C++", "Data structures"], cover: "files" },
  { slug: "tetris", title: "Tetris Game", category: "Games and systems", tone: 3, text: "The classic falling-block game, with scoring and rising levels.", stack: ["C++", "SFML"], cover: "blocks" },
  { slug: "pacman", title: "Pac-Man Game", category: "Games and systems", tone: 0, text: "A multi-threaded version of the maze game, with each ghost on its own thread.", stack: ["C++", "SFML", "Multi-threading"], cover: "maze" },
  { slug: "space-shooter", title: "Space Shooter", category: "Games and systems", tone: 1, text: "An arcade shooter with several enemy types, power-ups and levels.", stack: ["C++", "SFML", "OOP"], cover: "rocket" },
];

export const contact = {
  title: "Let’s build something great",
  intro: "Have a project, a role or a question? Send me a message and I’ll reply by email.",
};
export const notFound = { title: "That page isn’t here", body: "The link may be old. Everything is on the home page.", cta: "Go to the home page" };
