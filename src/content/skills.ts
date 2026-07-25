export type SkillGroup = {
  name: string;
  items: string[];
};

/** Full stack core + AI as a first-class group (not the only story). */
export const SKILL_GROUPS: SkillGroup[] = [
  {
    name: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Redux",
      "Tailwind CSS",
      "MUI",
      "Chakra UI",
    ],
  },
  {
    name: "Backend",
    items: ["Node.js", "Express.js", "REST APIs", "Socket.IO", "WebRTC", "JWT", "OAuth 2.0"],
  },
  {
    name: "AI / LLM",
    items: [
      "OpenAI API",
      "LLM Prompting",
      "Structured Outputs",
      "Multi-model Orchestration",
      "EVALS",
      "Vision-based Flows",
    ],
  },
  {
    name: "Database",
    items: ["MongoDB", "PostgreSQL"],
  },
  {
    name: "Cloud / DevOps",
    items: ["AWS Amplify", "Elastic Beanstalk", "GitHub CI/CD", "GitHub Actions", "Webhooks"],
  },
  {
    name: "Testing & Tools",
    items: ["Cypress", "Jest", "Chrome Extension (MV3)", "Cloudinary", "Supabase", "Beckn Protocol"],
  },
];
