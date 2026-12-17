/* ----------------------------------------------------------------
   Single source of truth for all site content.
   Edit here — every section reads from this file.

   Source: "Portfolio source: Vedant Yadav" (compiled 13 Dec 2026).
   Rules from that file:
   - Use only facts in the source. No invented numbers, links, dates or users.
   - Keep the labels "prototype", "in progress" and "not published".
   - Melo is NOT live, launched or monetised.
   - Don't name the MediTrack hospital ("a hospital in Nanded").
   - No code or live demo links for Voco or MediTrack (confidential).
   - No phone number on the public site.
------------------------------------------------------------------- */

export const profile = {
  name: "Vedant Vikas Yadav",
  headline: "Product-Minded Developer",
  tagline:
    "Developer with a product brain. I start from the user's problem and build the answer end to end.",
  subtext: "AI & Data Science at VIIT Pune · Graduating 2027",
  lookingFor: "Product & strategy roles",
  signOff:
    "Open to conversations on product, strategy, engineering, or interesting problems worth building for.",
  email: "yadavvedant11@gmail.com",
  location: "Pune, Maharashtra, India",
  github: "https://github.com/vedanntttt",
};

export const about = {
  statement:
    "A developer with a product brain. I start from the user's problem, do the research and customer conversations, and build the solution end to end. My real edge is judgment about what to build and why.",
  lookingFor:
    "Product and developer roles, and strategy roles close to product.",
  education: {
    degree: "B.Tech, Artificial Intelligence & Data Science",
    school: "VIIT Pune",
    detail: "Graduating 2027 · CGPA 8.42",
  },
  interests:
    "Startup case studies and funding rounds, business history, founder biographies, story-driven games.",
  interestTags: [
    "Startup case studies",
    "Funding rounds",
    "Business history",
    "Founder biographies",
    "Story-driven games",
  ],
};

/* Voco — Vedant's startup. Confidential: no code or demo links.
   Vedant (13 Dec 2026): Voco is now an agentic systems platform, but the meeting part
   stays core (it sends the tickets and holds the who-owns-what accountability layer). Only the facts he has given are used; add detail when he shares it. */
export const voco = {
  name: "Voco",
  role: "Solo founder",
  stage: "Pre-seed",
  tagline: "An agentic systems platform for engineering teams.",
  description:
    "At its core, Voco listens to team meetings, sends the tickets, and keeps the accountability layer: who owns what. It is growing into a wider agentic platform on top of that.",
  flow: ["Meeting", "Owners", "Tickets"],
  discovery: {
    label: "Customer discovery",
    body: "Conversations with engineers and engineering managers. ICP, pricing model, competitor teardowns and an investor deck.",
  },
  note: "Code and demo are confidential.",
};

export type SkillGroup = {
  label: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    label: "Product",
    skills: [
      "Customer discovery",
      "Client conversations",
      "Market & competitor research",
      "PRDs",
      "User stories",
      "Pricing & GTM",
    ],
  },
  {
    label: "AI & ML",
    skills: [
      "LLM fine-tuning (QLoRA)",
      "RAG",
      "Multi-agent systems",
      "Computer vision",
      "XGBoost",
      "Graph neural networks",
    ],
  },
  {
    label: "Build",
    skills: ["Python", "FastAPI", "React", "Supabase", "MongoDB", "ChromaDB"],
  },
  {
    label: "Ways of working",
    skills: ["Jira", "Confluence", "Agile sprints", "REST API testing"],
  },
];

export type Experience = {
  role: string;
  note?: string;
  company: string;
  period: string;
  location?: string;
  points: string[];
};

export const experience: Experience[] = [
  {
    role: "Product Intern",
    note: "Official title: SDE Intern",
    company: "Monkstack Solutions",
    period: "31 Aug – 25 Nov 2026",
    location: "Pune",
    points: [
      "Owned the proof of concept for a social media management web app.",
      "Did product and market research, competitor analysis and the PRD.",
      "Built the app, including the Instagram and LinkedIn integrations.",
      "Talked with clients during pilot trials, and shared research and feature suggestions with senior executives.",
    ],
  },
  {
    role: "Junior Python Developer",
    company: "Data Brix",
    period: "1 – 31 Mar 2026",
    points: [
      "Worked on REST APIs and edge-case testing.",
      "Used Jira, Confluence and Agile sprints.",
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  title: string;
  /** Small label above the title, e.g. "Client work". */
  context: string;
  /** Honest status line. Keep "prototype" / "paused" etc. where the source says so. */
  status?: string;
  summary: string;
  metrics?: Metric[];
  stack?: string[];
  // Leave undefined to hide the button. Voco and MediTrack must never get links.
  github?: string;
};

/* Six featured projects shown as the Work bento. */
export const projects: Project[] = [
  {
    title: "MediTrack",
    context: "Client work",
    status: "Deployed July 2025",
    summary:
      "Paid hospital records and scheduling web app for a hospital in Nanded: patient and appointment records, role-based login, responsive design and a Supabase backend. I onboarded the non-technical staff and maintained it for a year.",
    stack: ["Supabase", "Role-based login", "Responsive"],
  },
  {
    title: "PlantarIQ",
    context: "Winner · Nexus 3.0 hackathon",
    status: "Research prototype",
    summary:
      "Diabetic foot ulcer risk, from two models. Outputs a severity grade with confidence, zone risk scores, an estimated pressure hotspot map and an uncertainty flag.",
    metrics: [
      { value: "97.59%", label: "ConvNeXt-Small, wound images" },
      { value: "84.06%", label: "ResNet-18, thermograms" },
    ],
    stack: ["ConvNeXt-Small", "ResNet-18"],
  },
  {
    title: "SANCHAR",
    context: "Smart India Hackathon 2026 · Team Necromancers",
    status: "Cleared the internal selection round",
    summary:
      "“One Source In, Every Format Out.” Turns one source document into an executive summary, X thread, LinkedIn post, advisory and video package, with controls for audience, tone and language, including several Indian languages. Problem statement SIH26154 (NTRO).",
    stack: ["React", "Vite", "Tailwind", "FastAPI", "Groq"],
    github: "https://github.com/vedanntttt/Sanchar-AI-Content-transformation",
  },
  {
    title: "Melo",
    context: "AI wellness companion",
    status: "Not commercially launched · currently paused",
    summary:
      "Built solo, end to end: chat, journal reflections and daily mood messages, with subscription billing and Android packaging. Tried by 10 to 20 users on the web. I chose not to launch after assessing the data protection obligations.",
    stack: ["React", "FastAPI", "Groq (Llama 3.3 70B)", "MongoDB", "Supabase Auth"],
  },
  {
    title: "UPI Fraud Investigation Agents",
    context: "Google DeepMind Bangalore Hackathon",
    summary:
      "A Detector flags suspicious accounts, an Investigator traces the money hop by hop, and a Judge rejects weak evidence and sends it back.",
    stack: ["Multi-agent"],
    github: "https://github.com/vedanntttt/agentic-fraud-detection",
  },
  {
    title: "BIS standards RAG engine",
    context: "Retrieval",
    summary:
      "Hybrid retrieval over BIS technical standards: HyDE, ChromaDB, BM25, rank fusion and cross-encoder reranking.",
    metrics: [
      { value: "100%", label: "Hit Rate@3" },
      { value: "0.95", label: "MRR" },
    ],
    stack: ["HyDE", "ChromaDB", "BM25", "Reranking"],
    github: "https://github.com/vedanntttt/BIS-RAG-recommender",
  },
];

export type MoreProject = {
  name: string;
  what: string;
  detail: string;
  github?: string;
};

export const moreProjects: MoreProject[] = [
  {
    name: "Resume Ranker",
    what: "Ranks 100,000 candidates against a job description on CPU within 5 minutes (RedRob “India Runs” hackathon)",
    detail: "Python",
    github: "https://github.com/vedanntttt/Resume-ranker",
  },
  {
    name: "Rent and Flatmate Finder",
    what: "App built within a 16-hour deadline",
    detail: "FastAPI · React · Supabase · Groq",
    github: "https://github.com/vedanntttt/rent-flatmate",
  },
  {
    name: "MediGuide",
    what: "Healthcare navigator with cost estimates and provider ranking (Poonawalla Fincorp TenzorX)",
    detail: "FastAPI · ChromaDB · Groq · React",
  },
  {
    name: "GraphLens",
    what: "GraphRAG project",
    detail: "TigerGraph",
  },
  {
    name: "Image segmentation",
    what: "Duality AI hackathon model",
    detail: "SegFormer-B2 · mIoU 0.5689",
  },
  {
    name: "Text-to-SQL fine-tuning",
    what: "Local QLoRA pipeline on a small model",
    detail: "Qwen3-0.6B · RTX 3050",
  },
  {
    name: "Funding digest agent",
    what: "Indian startup funding summaries, built for a workshop",
    detail: "Lyzr Studio",
  },
  {
    name: "Verity",
    what: "Multi-agent claim verification (OpenAI Build Week meetup, Pune)",
    detail: "Multi-agent",
  },
];

export type InProgress = { title: string; github?: string };

export const inProgress: InProgress[] = [
  {
    title: "Hand-gesture Fruit Ninja-style game, being polished for browser play",
    github: "https://github.com/vedanntttt/Fruit-Ninja",
  },
  { title: "Voice agent that runs locally on a laptop" },
  { title: "Job search agent that finds roles and fills application forms" },
  {
    title:
      "E-commerce website for a clothing seller, built with a friend, with Razorpay payments",
  },
];

export type Research = {
  title: string;
  badge: string;
  metrics?: Metric[];
  points: string[];
  github?: string;
};

/* Published-style research first (has code), then the two unpublished papers. */
export const research: Research[] = [
  {
    title: "Anti-money-laundering detection",
    badge: "Research · code on GitHub",
    metrics: [
      { value: "0.2807", label: "F1 (XGBoost)" },
      { value: "0.9303", label: "AUC-ROC" },
      { value: "0.2056", label: "AUC-PR" },
    ],
    points: [
      "GNN and XGBoost models on about 1.34 million transactions (IBM AML HI-Small, 259:1 class imbalance). The best single model is XGBoost.",
      "Found and removed a label leak that had inflated earlier results.",
    ],
    github: "https://github.com/vedanntttt/transaction-flagging-system",
  },
  {
    title: "Marathi news headline classification",
    badge: "Not published",
    points: [
      "MahaNews. Targeting the journal Applied Intelligence.",
    ],
  },
  {
    title: "Conformal abstention for medical QA",
    badge: "Not published",
    points: [
      "Medical question answering in Hindi and Marathi, including romanised and code-mixed text.",
    ],
  },
];

export type Achievement = {
  title: string;
  description: string;
};

export const achievements: Achievement[] = [
  { title: "Winner, Nexus 3.0", description: "Hackathon, for PlantarIQ." },
  {
    title: "Winner, QuantQuest",
    description: "Mindspark at COEP Pune. Finance and portfolio management.",
  },
  {
    title: "India Builds with Claude",
    description: "Attended in Bengaluru.",
  },
  {
    title: "Google Data Analytics Professional Certificate",
    description: "Completed.",
  },
];

export const leadership: string[] = [
  "Coordinator, VIIT Hackathon Club. Ran the internal Smart India Hackathon selection for 200+ teams.",
  "Active in GDG Pune.",
];

export const navItems = [
  { id: "work", label: "Work" },
  { id: "voco", label: "Voco" },
  { id: "experience", label: "Experience" },
  { id: "research", label: "Research" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

/* The ride: a bicycle trip through the career, in order. Each chapter is a section of the page.
   Only facts from the source; dates only where the source gives them. */
export type ChapterId = "campus" | "client" | "databrix" | "hackathons" | "monkstack" | "voco";
export type Chapter = {
  id: ChapterId;
  name: string;
  /** second line on the roadside sign */
  sign: string;
  /** one line under the chapter picker */
  why: string;
  layers: { far: string; mid: string; near: string };
  heights?: { far?: number; mid?: number };
  kite?: boolean;
};
export const chapters: Chapter[] = [
  { id: "campus", name: "Campus", sign: "VIIT Pune", why: "B.Tech in AI & Data Science, graduating 2027", layers: { far: "pune-far", mid: "campus-mid", near: "campus-near" }, kite: true },
  { id: "client", name: "First client", sign: "2025", why: "MediTrack, for a hospital in Nanded", layers: { far: "nanded-far", mid: "nanded-mid", near: "nanded-near" } },
  { id: "databrix", name: "Data Brix", sign: "Mar 2026", why: "Junior Python Developer", layers: { far: "blr-far", mid: "blr-mid", near: "blr-near" }, heights: { far: 300, mid: 340 } },
  { id: "hackathons", name: "Hackathons", sign: "& builds", why: "Two wins, an SIH entry and side projects", layers: { far: "pune-far", mid: "hack-mid", near: "hack-near" }, kite: true },
  { id: "monkstack", name: "Monkstack", sign: "Aug – Nov 2026", why: "Product intern, from research to pilot", layers: { far: "pune-far", mid: "pune-mid", near: "pune-near" }, kite: true },
  { id: "voco", name: "Voco", sign: "Now", why: "Building my own startup", layers: { far: "ghat-far", mid: "voco-mid", near: "voco-near" }, heights: { far: 320 } },
];

/* "I start from the user's problem and stay for ..." Each one is work listed under Experience. */
export const stayFor = ["the research.", "the PRD.", "the build.", "the pilot."];
