/** Fallback when live GitHub API is unavailable. */
export const GITHUB_ACTIVITY = {
  username: "skrushna1704",
  profileUrl: "https://github.com/skrushna1704",
  summary: {
    publicRepos: 42,
    contributionsYear: 680,
    streakDays: 14,
  },
  pinned: [
    {
      name: "LearnLoop",
      description: "Peer-to-peer skill exchange with realtime messaging and video",
      language: "TypeScript",
      stars: 0,
      url: "https://github.com/skrushna1704/LearnLoop",
    },
    {
      name: "contentCreator",
      description: "Content creator tooling",
      language: null,
      stars: 0,
      url: "https://github.com/skrushna1704/contentCreator",
    },
    {
      name: "Grocery-Shop",
      description: "Grocery shop application",
      language: null,
      stars: 0,
      url: "https://github.com/skrushna1704/Grocery-Shop",
    },
  ],
  /** 52 weeks × intensity 0–4 for contribution heatmap mock */
  weeks: Array.from({ length: 52 }, (_, week) =>
    Array.from({ length: 7 }, (_, day) => ((week * 7 + day) * 17) % 5),
  ),
} as const;
