/** Static mock — upgrade to live GitHub API later if requested. */
export const GITHUB_ACTIVITY = {
  username: "skrushna1704",
  profileUrl: "https://github.com/skrushna1704",
  summary: {
    publicRepos: 24,
    contributionsYear: 680,
    streakDays: 14,
  },
  pinned: [
    {
      name: "learnloop",
      description: "Peer-to-peer skill exchange with realtime messaging and video",
      language: "TypeScript",
      stars: 12,
      url: "https://github.com/skrushna1704/learnloop",
    },
    {
      name: "portfolio",
      description: "Personal portfolio — AI Full Stack Engineer",
      language: "TypeScript",
      stars: 4,
      url: "https://github.com/skrushna1704/portfolio",
    },
    {
      name: "e-bazzar",
      description: "Full-stack ecommerce experiments",
      language: "JavaScript",
      stars: 6,
      url: "https://github.com/skrushna1704/e-bazzar",
    },
  ],
  /** 52 weeks × intensity 0–4 for contribution heatmap mock */
  weeks: Array.from({ length: 52 }, (_, week) =>
    Array.from({ length: 7 }, (_, day) => ((week * 7 + day) * 17) % 5),
  ),
} as const;
