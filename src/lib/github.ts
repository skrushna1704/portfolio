export type GithubRepo = {
  name: string;
  description: string | null;
  language: string | null;
  stars: number;
  url: string;
};

export type GithubActivityData = {
  username: string;
  profileUrl: string;
  summary: {
    publicRepos: number;
    followers: number;
    following: number;
  };
  weeks: number[][];
  pinned: GithubRepo[];
  source: "live" | "fallback";
};

const USERNAME = "skrushna1704";

/** Curated repos shown in the Activity snapshot (order preserved). */
const FEATURED_REPO_NAMES = ["LearnLoop", "contentCreator", "Grocery-Shop"] as const;

function levelFromCount(count: number): number {
  if (count <= 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 10) return 3;
  return 4;
}

/** Build 52x7 intensity grid from contribution calendar days. */
function weeksFromContributions(
  days: Array<{ date: string; count: number; level?: number }>,
): number[][] {
  if (!days.length) {
    return Array.from({ length: 52 }, (_, week) =>
      Array.from({ length: 7 }, (_, day) => ((week * 7 + day) * 17) % 5),
    );
  }

  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));
  const recent = sorted.slice(-364);
  const weeks: number[][] = [];
  for (let i = 0; i < recent.length; i += 7) {
    const chunk = recent.slice(i, i + 7);
    while (chunk.length < 7) chunk.push({ date: "", count: 0 });
    weeks.push(chunk.map((d) => (typeof d.level === "number" ? d.level : levelFromCount(d.count))));
  }
  return weeks.slice(-52);
}

export async function getGithubActivity(): Promise<GithubActivityData> {
  try {
    const [userRes, reposRes, contribRes] = await Promise.all([
      fetch(`https://api.github.com/users/${USERNAME}`, {
        next: { revalidate: 3600 },
        headers: { Accept: "application/vnd.github+json" },
      }),
      fetch(
        `https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=updated`,
        {
          next: { revalidate: 3600 },
          headers: { Accept: "application/vnd.github+json" },
        },
      ),
      fetch(`https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=last`, {
        next: { revalidate: 3600 },
      }),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      throw new Error("GitHub API unavailable");
    }

    const user = (await userRes.json()) as {
      public_repos: number;
      followers: number;
      following: number;
      html_url: string;
      login: string;
    };

    const repos = (await reposRes.json()) as Array<{
      name: string;
      description: string | null;
      language: string | null;
      stargazers_count: number;
      html_url: string;
      fork: boolean;
      archived: boolean;
    }>;

    const byName = new Map(repos.map((r) => [r.name.toLowerCase(), r]));
    const pinned = FEATURED_REPO_NAMES.map((name) => {
      const r = byName.get(name.toLowerCase());
      if (r) {
        return {
          name: r.name,
          description: r.description,
          language: r.language,
          stars: r.stargazers_count,
          url: r.html_url,
        };
      }
      return {
        name,
        description: null,
        language: null,
        stars: 0,
        url: `https://github.com/${USERNAME}/${name}`,
      };
    });

    let weeks: number[][] = [];
    if (contribRes.ok) {
      const contrib = (await contribRes.json()) as {
        contributions?: Array<{ date: string; count: number; level?: number }>;
      };
      weeks = weeksFromContributions(contrib.contributions ?? []);
    } else {
      weeks = weeksFromContributions([]);
    }

    return {
      username: user.login,
      profileUrl: user.html_url,
      summary: {
        publicRepos: user.public_repos,
        followers: user.followers,
        following: user.following,
      },
      weeks,
      pinned,
      source: "live",
    };
  } catch {
    const { GITHUB_ACTIVITY } = await import("@/content/github");
    return {
      username: GITHUB_ACTIVITY.username,
      profileUrl: GITHUB_ACTIVITY.profileUrl,
      summary: {
        publicRepos: GITHUB_ACTIVITY.summary.publicRepos,
        followers: 0,
        following: 0,
      },
      weeks: GITHUB_ACTIVITY.weeks.map((w) => [...w]),
      pinned: GITHUB_ACTIVITY.pinned.map((r) => ({
        name: r.name,
        description: r.description,
        language: r.language,
        stars: r.stars,
        url: r.url,
      })),
      source: "fallback",
    };
  }
}
