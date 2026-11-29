import "server-only";

import { away, githubLogin, hiddenRepos, projects } from "@/content/now";

export type Day = { date: string; count: number };

export type Project = { repo: string; name: string; icon?: string };

export type Entry =
  | {
      kind: "pushed";
      date: string;
      project: Project;
      title: string;
      commits: number;
    }
  | { kind: "released"; date: string; project: Project; title: string }
  | { kind: "quiet"; date: string; from: string; days: number }
  | ({ kind: "away" } & (typeof away)[number]);

export type Now = {
  weeks: Day[][];
  total: number;
  activeDays: number;
  busiest: Day;
  longestRun: number;
  longestQuiet: { from: string; to: string; days: number } | null;
  latest: { project: Project; title: string; at: string } | null;
  months: { label: string; entries: Entry[] }[];
};

type Commit = { committedDate: string; message: string };

type Response = {
  data: {
    user: {
      contributionsCollection: {
        contributionCalendar: {
          totalContributions: number;
          weeks: {
            contributionDays: { date: string; contributionCount: number }[];
          }[];
        };
      };
      repositories: {
        nodes: {
          name: string;
          defaultBranchRef: { target: { history: { nodes: Commit[] } } } | null;
          releases: {
            nodes: {
              name: string | null;
              tagName: string;
              publishedAt: string | null;
              isDraft: boolean;
            }[];
          };
        }[];
      };
    };
  };
};

const QUERY = `query($login: String!, $since: GitTimestamp!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount } }
      }
    }
    repositories(privacy: PUBLIC, ownerAffiliations: OWNER, isFork: false, first: 30, orderBy: { field: PUSHED_AT, direction: DESC }) {
      nodes {
        name
        defaultBranchRef {
          target { ... on Commit { history(since: $since, first: 100) { nodes { committedDate message } } } }
        }
        releases(first: 5, orderBy: { field: CREATED_AT, direction: DESC }) {
          nodes { name tagName publishedAt isDraft }
        }
      }
    }
  }
}`;

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const WINDOW_DAYS = 45;
const QUIET_DAYS = 7;
const TIME_ZONE = "Africa/Lagos";

const dayOf = (iso: string) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE }).format(
    new Date(iso),
  );

const project = (repo: string): Project => ({
  repo,
  ...(projects[repo] ?? { name: repo }),
});

function tidy(headline: string) {
  const text = headline.replace(/^[a-z]+(\([^)]*\))?!?:\s*/i, "");
  return text.charAt(0).toUpperCase() + text.slice(1);
}

const firstLine = (message: string) => message.split("\n")[0].trim();

const isNoise = (headline: string) =>
  /^(merge\b|release\s+v?\d)/i.test(headline);

function longestRun(days: Day[]) {
  let best = 0;
  let run = 0;
  for (const day of days) {
    run = day.count > 0 ? run + 1 : 0;
    best = Math.max(best, run);
  }
  return best;
}

function quietStretches(days: Day[]) {
  const stretches: { from: string; to: string; days: number }[] = [];
  let start: string | null = null;
  days.forEach((day, i) => {
    if (day.count === 0) start ??= day.date;
    if (start && (day.count > 0 || i === days.length - 1)) {
      const to = day.count > 0 ? days[i - 1].date : day.date;
      const length = (Date.parse(to) - Date.parse(start)) / 86_400_000 + 1;
      if (length >= QUIET_DAYS)
        stretches.push({ from: start, to, days: length });
      start = null;
    }
  });
  return stretches;
}

export async function getNow(): Promise<Now | null> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) return null;

  const since = new Date(Date.now() - WINDOW_DAYS * 86_400_000).toISOString();
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: QUERY,
      variables: { login: githubLogin, since },
    }),
    cache: "force-cache",
    next: { revalidate: 600, tags: ["now"] },
  });
  if (!res.ok) return null;
  const { data }: Response = await res.json();
  if (!data?.user) return null;

  const calendar = data.user.contributionsCollection.contributionCalendar;
  const weeks = calendar.weeks.map((week) =>
    week.contributionDays.map((day) => ({
      date: day.date,
      count: day.contributionCount,
    })),
  );
  const days = weeks.flat();

  const entries: Entry[] = [];
  let latest: Now["latest"] = null;

  for (const repo of data.user.repositories.nodes) {
    if (hiddenRepos.has(repo.name)) continue;
    const commits = (repo.defaultBranchRef?.target.history.nodes ?? []).filter(
      (commit) => !isNoise(firstLine(commit.message)),
    );
    const byDay = new Map<string, Commit[]>();
    for (const commit of commits) {
      const day = dayOf(commit.committedDate);
      byDay.set(day, [...(byDay.get(day) ?? []), commit]);
    }
    for (const [date, list] of byDay) {
      entries.push({
        kind: "pushed",
        date,
        project: project(repo.name),
        title: tidy(firstLine(list[0].message)),
        commits: list.length,
      });
    }
    if (commits[0] && (!latest || commits[0].committedDate > latest.at)) {
      latest = {
        project: project(repo.name),
        title: tidy(firstLine(commits[0].message)),
        at: commits[0].committedDate,
      };
    }
    const releasesByDay = new Map<string, string[]>();
    for (const release of repo.releases.nodes) {
      if (
        release.isDraft ||
        !release.publishedAt ||
        release.publishedAt < since
      )
        continue;
      const day = dayOf(release.publishedAt);
      releasesByDay.set(day, [
        release.name || release.tagName,
        ...(releasesByDay.get(day) ?? []),
      ]);
    }
    for (const [date, names] of releasesByDay) {
      const name = project(repo.name).name;
      const bare = names.map((n) =>
        n.toLowerCase().startsWith(name.toLowerCase())
          ? n.slice(name.length).trim()
          : n,
      );
      entries.push({
        kind: "released",
        date,
        project: project(repo.name),
        title:
          bare.length === 1
            ? `${name} ${bare[0]}`
            : bare.length === 2
              ? `${name} ${bare[0]} and ${bare[1]}`
              : `${name} ${bare[0]} to ${bare.at(-1)}`,
      });
    }
  }

  const stretches = quietStretches(days);
  const windowStart = dayOf(since);
  for (const stretch of stretches) {
    if (stretch.to < windowStart) continue;
    entries.push({
      kind: "quiet",
      date: stretch.to,
      from: stretch.from,
      days: stretch.days,
    });
  }

  for (const outing of away) {
    if (outing.date >= windowStart) entries.push({ kind: "away", ...outing });
  }

  entries.sort(
    (a, b) =>
      b.date.localeCompare(a.date) ||
      Number(b.kind === "away") - Number(a.kind === "away") ||
      (a.kind === "released" ? -1 : 1),
  );

  const months: Now["months"] = [];
  for (const entry of entries) {
    const label = MONTHS[Number(entry.date.slice(5, 7)) - 1];
    const month = months.at(-1);
    if (month?.label === label) month.entries.push(entry);
    else months.push({ label, entries: [entry] });
  }

  return {
    weeks,
    total: calendar.totalContributions,
    activeDays: days.filter((day) => day.count > 0).length,
    busiest: days.reduce((a, b) => (b.count > a.count ? b : a)),
    longestRun: longestRun(days),
    longestQuiet: stretches.reduce<Now["longestQuiet"]>(
      (a, b) => (!a || b.days > a.days ? b : a),
      null,
    ),
    latest,
    months,
  };
}
