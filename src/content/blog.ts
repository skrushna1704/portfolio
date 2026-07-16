export type MediumPost = {
  title: string;
  url: string;
  publishedAt: string;
  readMinutes: number;
  tags: string[];
};

/** Outbound Medium showcase — update URLs if slugs differ on public profile. */
export const MEDIUM_POSTS: MediumPost[] = [
  {
    title: "React Native for React Developers: A Practical Transition Guide",
    url: "https://medium.com/@skrushna1704/react-native-for-react-developers-a-practical-transition-guide",
    publishedAt: "2025-12-26",
    readMinutes: 3,
    tags: ["React Native", "React"],
  },
  {
    title: "MCP (Model Context Protocol)",
    url: "https://medium.com/@skrushna1704/mcp-model-context-protocol",
    publishedAt: "2025-06-06",
    readMinutes: 6,
    tags: ["AI", "MCP"],
  },
  {
    title: "Access Token vs Refresh Token: A Beginner's Guide",
    url: "https://medium.com/@skrushna1704/access-token-vs-refresh-token-a-beginners-guide",
    publishedAt: "2024-08-23",
    readMinutes: 3,
    tags: ["Auth", "Security"],
  },
  {
    title: "Essential Concepts for Every JS Developer",
    url: "https://medium.com/@skrushna1704/essential-concepts-for-every-js-developer",
    publishedAt: "2024-02-07",
    readMinutes: 6,
    tags: ["JavaScript"],
  },
  {
    title: "Everything About Promises",
    url: "https://medium.com/@skrushna1704/everything-about-promises",
    publishedAt: "2024-02-07",
    readMinutes: 3,
    tags: ["JavaScript"],
  },
  {
    title: "Enhancing Performance with Lazy Loading in React",
    url: "https://medium.com/@skrushna1704/enhancing-performance-with-lazy-loading-in-react",
    publishedAt: "2024-01-02",
    readMinutes: 3,
    tags: ["React", "Performance"],
  },
  {
    title: "JavaScript Concept, You should Know",
    url: "https://medium.com/@skrushna1704/javascript-concept-you-should-know",
    publishedAt: "2023-02-09",
    readMinutes: 3,
    tags: ["JavaScript"],
  },
];

export function getFeaturedPosts(count = 3) {
  return MEDIUM_POSTS.slice(0, count);
}
