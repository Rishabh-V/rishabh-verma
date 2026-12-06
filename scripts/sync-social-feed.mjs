/**
 * Fetches LinkedIn + X posts from third-party RSS URLs (RSS.app, self-hosted RSSHub, etc.)
 * and writes src/data/social-posts.generated.json for the static build.
 *
 * Env:
 *   SOCIAL_RSS_LINKEDIN_URL — RSS for your LinkedIn posts
 *   SOCIAL_RSS_X_URL — RSS for your X timeline
 *   SOCIAL_FEED_LIMIT — max items per platform (default 3)
 */
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import Parser from "rss-parser";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outPath = join(__dirname, "../src/data/social-posts.generated.json");
const curatedPath = join(__dirname, "../src/data/social-feed-curated.json");

const X_JINA_PROFILE = "https://r.jina.ai/https://x.com/VermaRishabh";

/** Known status IDs for Jina timeline lines (logged-out X order). */
const X_JINA_HINTS = [
  {
    re: /Hon'?ble Prime Minister|HappyBirthdayModiji|narendramodi/i,
    statusId: "1968160856581239058",
    date: "2025-09-17",
  },
  {
    re: /Maha Kumbh|myogiadityanath/i,
    statusId: "1888312144493781025",
    date: "2025-02-09",
  },
  {
    re: /freeCodeCamp|Foundational C#/i,
    statusId: "1706521760357646357",
    date: "2023-09-26",
  },
  {
    re: /roadmap.*Visual Studio|madskristensen/i,
    statusId: "1632330873784930304",
    date: "2023-03-05",
  },
];

const LIMIT = Number.parseInt(process.env.SOCIAL_FEED_LIMIT ?? "3", 10) || 3;
const feeds = {
  linkedin: process.env.SOCIAL_RSS_LINKEDIN_URL?.trim() || "",
  x: process.env.SOCIAL_RSS_X_URL?.trim() || "",
};

const parser = new Parser({
  timeout: 30_000,
  headers: {
    "User-Agent": "rishabh-verma-site/1.0 (social feed sync)",
    Accept: "application/rss+xml, application/xml, text/xml, */*",
  },
});

function loadExisting() {
  try {
    return JSON.parse(readFileSync(outPath, "utf8"));
  } catch {
    return { syncedAt: null, linkedin: [], x: [] };
  }
}

function stripHtml(html) {
  if (!html) return "";
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function toIsoDate(pubDate, isoDate) {
  const raw = isoDate || pubDate;
  if (!raw) return new Date().toISOString().slice(0, 10);
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return new Date().toISOString().slice(0, 10);
  return d.toISOString().slice(0, 10);
}

function idFromHref(href) {
  const slug = href.replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-|-$/g, "");
  return slug.slice(0, 120) || `post-${Date.now()}`;
}

function normalizeItem(item, platform) {
  const href = item.link || item.guid || "";
  if (!href) return null;

  const text =
    stripHtml(item.contentSnippet) ||
    stripHtml(item.content) ||
    (item.title && !item.title.includes("http") ? item.title : "") ||
    "View post";

  return {
    id: `${platform}-${idFromHref(href)}`,
    platform,
    date: toIsoDate(item.pubDate, item.isoDate),
    text: text.length > 320 ? `${text.slice(0, 317)}…` : text,
    href,
  };
}

function cleanSocialLine(line) {
  return line
    .replace(/^\*\s+/, "")
    .replace(/\[!\[[^\]]*]\([^)]+\)]\([^)]+\)/g, " ")
    .replace(/\[([^\]]+)]\([^)]+\)/g, "$1")
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function jinaTweetLines(body) {
  return body
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l.startsWith("* ") && !l.includes("![") && !/^\* \[\]\(/.test(l));
}

async function fetchXFromJina() {
  const res = await fetch(X_JINA_PROFILE, {
    headers: { Accept: "text/markdown", "User-Agent": "rishabh-verma-site/1.0" },
  });
  if (!res.ok) throw new Error(`Jina HTTP ${res.status}`);
  const body = await res.text();
  const tweetLines = jinaTweetLines(body);
  const curatedX = loadCurated().x ?? [];
  const posts = [];

  for (const hint of X_JINA_HINTS) {
    const line = tweetLines.find((l) => hint.re.test(l)) ?? body.split("\n").find((l) => hint.re.test(l) && !l.includes("!["));
    const curatedMatch = curatedX.find((p) => p.href?.includes(hint.statusId));
    const text = line ? cleanSocialLine(line) : curatedMatch?.text ?? "";
    if (!text || text.includes("![") || text.length < 12) {
      if (curatedMatch?.text) {
        posts.push({
          id: curatedMatch.id,
          platform: "x",
          date: hint.date,
          text: curatedMatch.text,
          href: curatedMatch.href,
        });
      }
      continue;
    }
    posts.push({
      id: `x-${hint.statusId}`,
      platform: "x",
      date: hint.date,
      text: text.length > 320 ? `${text.slice(0, 317)}…` : text,
      href: `https://x.com/VermaRishabh/status/${hint.statusId}`,
    });
    if (posts.length >= LIMIT) break;
  }
  return posts;
}

function loadCurated() {
  try {
    return JSON.parse(readFileSync(curatedPath, "utf8"));
  } catch {
    return { linkedin: [], x: [] };
  }
}

function curatedLinkedInTop() {
  const { linkedin = [] } = loadCurated();
  return [...linkedin]
    .sort((a, b) => {
      const er = (b.engagement ?? 0) - (a.engagement ?? 0);
      if (er !== 0) return er;
      return b.date.localeCompare(a.date);
    })
    .slice(0, LIMIT)
    .map(({ id, platform, date, text, href }) => ({ id, platform, date, text, href }));
}

async function fetchPlatform(platform, url) {
  const feed = await parser.parseURL(url);
  const posts = [];
  for (const item of feed.items ?? []) {
    const post = normalizeItem(item, platform);
    if (post) posts.push(post);
    if (posts.length >= LIMIT) break;
  }
  return posts;
}

async function main() {
  const existing = loadExisting();
  const result = {
    syncedAt: new Date().toISOString(),
    source: {
      linkedin: feeds.linkedin || null,
      x: feeds.x || null,
    },
    linkedin: [...existing.linkedin],
    x: [...existing.x],
  };

  const tasks = [];
  if (feeds.linkedin) {
    tasks.push(
      fetchPlatform("linkedin", feeds.linkedin)
        .then((posts) => {
          if (posts.length) result.linkedin = posts;
        })
        .catch((err) => {
          console.warn(`[sync-social] LinkedIn RSS failed: ${err.message}`);
        }),
    );
  } else {
    result.linkedin = curatedLinkedInTop();
    console.log("[sync-social] SOCIAL_RSS_LINKEDIN_URL not set — using curated top LinkedIn posts.");
  }

  if (feeds.x) {
    tasks.push(
      fetchPlatform("x", feeds.x)
        .then((posts) => {
          if (posts.length) result.x = posts;
        })
        .catch((err) => {
          console.warn(`[sync-social] X RSS failed: ${err.message}`);
        }),
    );
  } else {
    tasks.push(
      fetchXFromJina()
        .then((posts) => {
          if (posts.length) {
            result.x = posts;
            result.source.x = X_JINA_PROFILE;
          }
        })
        .catch((err) => {
          console.warn(`[sync-social] X Jina snapshot failed: ${err.message}`);
        }),
    );
  }

  await Promise.all(tasks);

  function mergeToLimit(platform, posts) {
    const fallback = (loadCurated()[platform] ?? []).map(({ id, platform: p, date, text, href }) => ({
      id,
      platform: p,
      date,
      text,
      href,
    }));
    const seen = new Set();
    const merged = [];
    const order = platform === "x" ? [...fallback, ...posts] : [...posts, ...fallback];
    for (const post of order) {
      if (seen.has(post.href)) continue;
      const text = cleanSocialLine(post.text || "");
      const dirty = !text || /\[!\[|pbs\.twimg/i.test(post.text || "");
      if (dirty) {
        const fb = fallback.find((f) => f.href === post.href);
        if (fb?.text) {
          seen.add(post.href);
          merged.push({ ...post, text: fb.text });
          if (merged.length >= LIMIT) break;
          continue;
        }
      }
      seen.add(post.href);
      merged.push(dirty && text ? { ...post, text } : { ...post, text: text || post.text });
      if (merged.length >= LIMIT) break;
    }
    return merged;
  }

  result.linkedin = mergeToLimit("linkedin", result.linkedin);
  result.x = mergeToLimit("x", result.x);

  if (!feeds.linkedin && !feeds.x && !result.source.x) {
    result.syncedAt = existing.syncedAt;
    result.source = existing.source ?? result.source;
  }

  writeFileSync(outPath, `${JSON.stringify(result, null, 2)}\n`);
  console.log(
    `[sync-social] Wrote ${result.linkedin.length} LinkedIn + ${result.x.length} X posts → social-posts.generated.json`,
  );
}

main().catch((err) => {
  console.error("[sync-social] Fatal:", err);
  process.exit(1);
});