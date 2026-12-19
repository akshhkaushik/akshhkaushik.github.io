export interface Post {
  slug: string;
  title: string;
  summary: string;
  date: string; // ISO date, used for sorting
  displayDate: string;
  readingTime: string;
  tags: string[];
}

// One entry per post. The post page itself lives at src/app/blog/<slug>/page.tsx.
export const posts: Post[] = [
  {
    slug: "cai-tax-orchestrator",
    title: "CA-OS: what I built to take the labour out of a CA firm's month",
    summary:
      "A tax orchestrator that prepares GSTR-3B, TDS and income-tax engagements, checks them with code, and stops in front of a partner's login. What it does, how it works, and where it goes next.",
    date: "2026-12-19",
    displayDate: "19 December 2026",
    readingTime: "11 min read",
    tags: ["Python", "LangGraph", "FastAPI", "Tax"],
  },
];
