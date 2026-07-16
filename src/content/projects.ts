export type Project = {
  slug: string;
  name: string;
  tagline: string;
  problem: string;
  solution: string;
  architecture: string;
  tech: string[];
  challenges: string[];
  outcome: string;
  liveUrl: string | null;
  githubUrl: string | null;
  featured: boolean;
};

export const PROJECTS: Project[] = [
  {
    slug: "devzy",
    name: "Devzy",
    tagline: "AI code validation and governance for regulated teams",
    problem:
      "Engineering orgs in regulated industries need trustworthy AI code review that covers security, compliance, and quality — not vibes-based suggestions.",
    solution:
      "An AI-native Human-AI validation platform with conversation feedback loops, GitHub-native scanning, EVALS, and multi-model orchestration.",
    architecture:
      "React client + Node.js APIs, GitHub Webhooks/Actions pipeline, multi-LLM router (GPT/Claude/OSS), EVALS harness, and a 6-layer validation engine.",
    tech: ["React", "Node.js", "Multi-LLM Orchestration", "GitHub Webhooks", "EVALS", "GitHub Actions"],
    challenges: [
      "Keeping multi-model outputs consistent across security and compliance dimensions",
      "Real-time PR feedback without blocking developer flow",
      "Measuring quality with EVALS instead of anecdotal review",
    ],
    outcome:
      "50%+ accuracy improvement vs single-model approaches and ~33% cost savings via orchestration; production validation across Architecture, Compliance, Security, Performance, Quality, and UX.",
    liveUrl: null,
    githubUrl: null,
    featured: true,
  },
  {
    slug: "azisly",
    name: "Azisly.ai",
    tagline: "AI-assisted career platform with vision-powered automation",
    problem:
      "Job search is fragmented — profiles, applications, interview prep, and company research live in disconnected tools.",
    solution:
      "A full-stack career platform plus Chrome Extension that uses LLM and vision to understand job pages and accelerate applications.",
    architecture:
      "React web app, Node.js REST APIs, Chrome Extension MV3, OpenAI vision/LLM flows for form detection and auto-answer generation.",
    tech: ["React", "Node.js", "Chrome Extension MV3", "OpenAI API", "REST APIs"],
    challenges: [
      "Reliable form understanding across inconsistent ATS UIs",
      "Secure auth and profile data handling",
      "Balancing automation with user control",
    ],
    outcome:
      "End-to-end product surface: auth, profiles, resume generation, interview prep, company insights, and automated application assistance.",
    liveUrl: null,
    githubUrl: null,
    featured: true,
  },
  {
    slug: "learnloop",
    name: "LearnLoop",
    tagline: "Peer-to-peer skill exchange with realtime messaging and video",
    problem:
      "Learners need a trusted place to exchange skills with realtime collaboration — not another static course catalog.",
    solution:
      "A P2P skill exchange platform with secure auth, messaging, video calls, and AWS deployment.",
    architecture:
      "React/Next frontend, Socket.IO + WebRTC realtime layer, JWT + Google OAuth, OpenAI-assisted features, Amplify + Elastic Beanstalk deploy.",
    tech: ["Socket.IO", "WebRTC", "JWT", "OAuth 2.0", "OpenAI API", "AWS Amplify", "Elastic Beanstalk"],
    challenges: [
      "Stable WebRTC sessions across networks",
      "Auth that supports both JWT and OAuth",
      "Component system reusable across product surfaces",
    ],
    outcome: "Shipped realtime messaging/video, secure auth, 100+ reusable components, live on AWS.",
    liveUrl: "https://www.learnloop.world",
    githubUrl: "https://github.com/skrushna1704/learnloop",
    featured: true,
  },
  {
    slug: "docbyink",
    name: "DocByInk",
    tagline: "Document intelligence product (case study expanding)",
    problem:
      "Teams need faster, more accurate ways to turn documents into structured, actionable knowledge.",
    solution:
      "DocByInk focuses on document-centric workflows with AI assistance — full narrative and demos coming soon.",
    architecture:
      "Modern web stack with AI-assisted document processing pipeline (details to be published).",
    tech: ["React", "Node.js", "AI / LLM"],
    challenges: [
      "Preserving layout fidelity while extracting structure",
      "Trust and review loops for AI-extracted content",
    ],
    outcome: "Case study shell live on this portfolio — live demo and deeper architecture notes coming soon.",
    liveUrl: null,
    githubUrl: null,
    featured: true,
  },
];

export function getAllProjects() {
  return PROJECTS;
}

export function getFeaturedProjects() {
  return PROJECTS.filter((p) => p.featured);
}

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}
