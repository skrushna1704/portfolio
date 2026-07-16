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
  image: string | null;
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
      "An AI-native Human-AI validation platform with conversation feedback loops, GitHub-native scanning, EVALS, and multi-model orchestration — Defender for AI non-deterministic outcomes across the SDLC.",
    architecture:
      "React client + Node.js APIs, GitHub Webhooks/Actions pipeline, multi-LLM router (GPT/Claude/OSS), EVALS harness, and a 6-layer validation engine (Architecture → Experience).",
    tech: ["React", "Node.js", "Multi-LLM Orchestration", "GitHub Webhooks", "EVALS", "GitHub Actions"],
    challenges: [
      "Keeping multi-model outputs consistent across security and compliance dimensions",
      "Real-time PR feedback without blocking developer flow",
      "Measuring quality with EVALS instead of anecdotal review",
    ],
    outcome:
      "50%+ accuracy improvement vs single-model approaches and ~33% cost savings via orchestration; production validation across Architecture, Compliance, Security, Performance, Quality, and UX.",
    liveUrl: "https://app.devzy.ai/",
    githubUrl: null,
    image: "/images/devzy.webp",
    featured: true,
  },
  {
    slug: "azisly",
    name: "Azisly.ai",
    tagline: "AI coach for interviews, resumes, and corporate career prep",
    problem:
      "Job search is fragmented — profiles, applications, interview prep, and company research live in disconnected tools.",
    solution:
      "A full-stack career platform with MockMate AI interviews, Resume Architect, domain prep, and pricing tiers — plus Chrome Extension flows that use LLM/vision to understand job pages.",
    architecture:
      "React web app, Node.js REST APIs, Chrome Extension MV3, OpenAI vision/LLM flows for form detection and auto-answer generation.",
    tech: ["React", "Node.js", "Chrome Extension MV3", "OpenAI API", "REST APIs"],
    challenges: [
      "Reliable form understanding across inconsistent ATS UIs",
      "Secure auth and profile data handling",
      "Balancing automation with user control",
    ],
    outcome:
      "End-to-end product surface: auth, profiles, resume generation, mock interviews, domain prep, and automated application assistance — live at azisly.ai.",
    liveUrl: "https://azisly.ai/",
    githubUrl: null,
    image: "/images/azisly.webp",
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
    image: "/images/learnloop.png",
    featured: true,
  },
  {
    slug: "docbyink",
    name: "DocByInk",
    tagline: "Handcrafted documents and private PDF tools for India",
    problem:
      "People need professional resumes, biodata, invoices, and PDF utilities without uploading sensitive files to a server or paying a subscription.",
    solution:
      "A document creation platform with handcrafted templates (not AI-generated), live preview editing, pay-once PDF download, and browser-private PDF tools to merge, compress, sign, and share.",
    architecture:
      "Modern web app with client-side document builders, template engine, download/checkout flow, and in-browser PDF tooling so files can stay on-device.",
    tech: ["React", "Next.js", "PDF tooling", "Client-side storage", "Payments"],
    challenges: [
      "Print-ready layout fidelity across resume, biodata, invoice, and ID templates",
      "Keeping PDF tools private (no upload) while remaining mobile-friendly",
      "Clear pay-at-download pricing without subscriptions",
    ],
    outcome:
      "Live product at dockbyink.com — 8 document types, free PDF tools, Premium (₹80) and Super Premium (₹100) per-PDF pricing.",
    liveUrl: "https://www.dockbyink.com/",
    githubUrl: null,
    image: "/images/docbyink.webp",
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
