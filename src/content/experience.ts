export type ExperienceRole = {
  company: string;
  title: string;
  location: string;
  start: string;
  end: string;
  bullets: string[];
};

export const EXPERIENCE: ExperienceRole[] = [
  {
    company: "Devzy.ai",
    title: "AI Full Stack Developer",
    location: "Remote",
    start: "28 Jan 2026",
    end: "Present",
    bullets: [
      "Own frontend and backend for an AI-native Human-AI Code Validation and Governance platform for regulated industries (SOC 2, HIPAA, PCI-DSS, GDPR).",
      "Built and owned the Conversation Feedback Loop — structured feedback on AI code reviews that improves model pipelines.",
      "Shipped GitHub Webhook integration for real-time scans on push/PR events with results delivered via GitHub Actions.",
      "Building EVALS to benchmark LLM output quality across accuracy, consistency, and compliance.",
      "Integrated multi-model LLM orchestration (GPT, Claude, OSS) with 50%+ accuracy gains over single-model approaches.",
      "Built REST APIs for a 6-layer validation architecture: Architecture, Compliance, Security (OWASP/CWE), Performance, Quality, UX.",
    ],
  },
  {
    company: "Enterprise Minds, Inc",
    title: "Full Stack Developer",
    location: "Pune, India",
    start: "21 Sep 2021",
    end: "Present",
    bullets: [
      "Developed multiple Beckn Application Platforms (BAPs) for mobility, retail, and tourism domains.",
      "Owned end-to-end features across Azisly.ai — web app, backend APIs, and Chrome Extension (MV3).",
      "Integrated LLM and vision-based flows for job-page understanding, form detection, and auto-answer generation.",
      "Built REST APIs for authentication, user profiles, and analytics tracking.",
      "Optimized MongoDB queries, improving API response times by 60%.",
      "Delivered scalable frontend with React, TypeScript, and Redux.",
    ],
  },
];
