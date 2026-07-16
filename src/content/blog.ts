export type MediumPost = {
  title: string;
  url: string;
  publishedAt: string;
  readMinutes: number;
  tags: string[];
};

/** Outbound Medium showcase — newest first. */
export const MEDIUM_POSTS: MediumPost[] = [
  {
    title: "React Native for React Developers: A Practical Transition Guide",
    url: "https://medium.com/@skrushna1704/react-native-for-react-developers-a-practical-transition-guide-b8646c545ebe",
    publishedAt: "2025-12-26",
    readMinutes: 3,
    tags: ["React Native", "React"],
  },
  {
    title: "MCP (Model Context Protocol)",
    url: "https://medium.com/@skrushna1704/mcp-model-context-protocol-bd6110ccc8b0",
    publishedAt: "2025-06-06",
    readMinutes: 6,
    tags: ["AI", "MCP"],
  },
  {
    title: "Access Token vs Refresh Token: A Beginner's Guide",
    url: "https://medium.com/@skrushna1704/access-token-vs-refresh-token-a-beginners-guide-73172b6c5e36",
    publishedAt: "2024-08-23",
    readMinutes: 3,
    tags: ["Auth", "Security"],
  },
  {
    title: "Essential Concepts for Every JS Developer",
    url: "https://medium.com/@skrushna1704/essential-concepts-for-every-js-developer-ce4c1bc65c72",
    publishedAt: "2024-02-07",
    readMinutes: 6,
    tags: ["JavaScript"],
  },
  {
    title: "Everything About Promises",
    url: "https://medium.com/@skrushna1704/everything-about-promises-18394a5a65be",
    publishedAt: "2024-02-07",
    readMinutes: 3,
    tags: ["JavaScript"],
  },
  {
    title: "Enhancing Performance with Lazy Loading in React",
    url: "https://medium.com/@skrushna1704/enhancing-performance-with-lazy-loading-in-react-a84502140d56",
    publishedAt: "2024-01-02",
    readMinutes: 3,
    tags: ["React", "Performance"],
  },
  {
    title: "JavaScript Concept You Should Know",
    url: "https://medium.com/@skrushna1704/javascript-concept-you-should-know-80964b770ea4",
    publishedAt: "2023-02-09",
    readMinutes: 3,
    tags: ["JavaScript"],
  },
];

export function getFeaturedPosts(count = 3) {
  return MEDIUM_POSTS.slice(0, count);
}
