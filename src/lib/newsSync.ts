import { getDb, logActivity } from "./db";
import { slugify } from "./cms";

interface FeedSource {
  category: string;
  sourceName: string;
  url: string;
}

const NEWS_FEEDS: FeedSource[] = [
  {
    category: "AI News",
    sourceName: "Google AI Blog",
    url: "https://blog.google/technology/ai/rss/",
  },
  {
    category: "Drupal News",
    sourceName: "Drupal.org",
    url: "https://www.drupal.org/planet/rss.xml",
  },
  {
    category: "WordPress News",
    sourceName: "WordPress.org",
    url: "https://wordpress.org/news/feed/",
  },
  {
    category: "Security",
    sourceName: "The Hacker News",
    url: "https://feeds.feedburner.com/TheHackersNews",
  },
];

interface ParsedItem {
  title: string;
  link: string;
  description: string;
}

function decodeEntities(str: string): string {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractTag(block: string, tag: string): string {
  const match = block.match(
    new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i")
  );
  return match ? decodeEntities(match[1]) : "";
}

function parseRssItems(xml: string, limit = 2): ParsedItem[] {
  const items: ParsedItem[] = [];
  const itemMatches = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];

  for (const raw of itemMatches.slice(0, limit)) {
    const title = extractTag(raw, "title");
    const link = extractTag(raw, "link");
    const description =
      extractTag(raw, "description") || extractTag(raw, "content:encoded");
    if (title && link) {
      items.push({ title, link, description });
    }
  }
  return items;
}

async function generateAiPerspective(
  title: string,
  category: string,
  sourceName: string,
  rawSummary: string
): Promise<{ excerpt: string; paragraphs: string[] }> {
  const fallbackExcerpt =
    rawSummary.slice(0, 175).trim() + (rawSummary.length > 175 ? "..." : "");
  const fallbackParagraphs = [
    rawSummary ||
      `Latest update in ${category} from ${sourceName}: ${title}.`,
    `Why it matters for businesses: Keeping pace with developments in ${category} helps organizations make informed technology, security, and operational decisions.`,
  ];

  const openaiKey = process.env.OPENAI_API_KEY;
  if (!openaiKey) {
    return { excerpt: fallbackExcerpt, paragraphs: fallbackParagraphs };
  }

  try {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${openaiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        temperature: 0.4,
        messages: [
          {
            role: "system",
            content:
              "You write concise, practical executive summaries for Winnerjit Singh Rathor (AI & Business Technology Strategist). Return JSON with keys: excerpt (max 160 chars) and paragraphs (array of 2-3 short paragraphs explaining the news and why it matters to business leaders).",
          },
          {
            role: "user",
            content: `Category: ${category}\nSource: ${sourceName}\nTitle: ${title}\nSummary: ${rawSummary.slice(0, 600)}`,
          },
        ],
        response_format: { type: "json_object" },
      }),
    });

    if (!res.ok) {
      return { excerpt: fallbackExcerpt, paragraphs: fallbackParagraphs };
    }

    const data = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const content = data.choices?.[0]?.message?.content;
    if (!content) {
      return { excerpt: fallbackExcerpt, paragraphs: fallbackParagraphs };
    }

    const parsed = JSON.parse(content) as {
      excerpt?: string;
      paragraphs?: string[];
    };
    return {
      excerpt: parsed.excerpt || fallbackExcerpt,
      paragraphs:
        Array.isArray(parsed.paragraphs) && parsed.paragraphs.length > 0
          ? parsed.paragraphs
          : fallbackParagraphs,
    };
  } catch {
    return { excerpt: fallbackExcerpt, paragraphs: fallbackParagraphs };
  }
}

export async function syncAiAndTechNews(): Promise<{
  added: number;
  checkedFeeds: number;
}> {
  const db = getDb();
  let added = 0;
  let checkedFeeds = 0;

  const insertStmt = db.prepare(`
    INSERT OR IGNORE INTO insights (
      slug, title, category, tags, excerpt, content, read_time,
      published_label, status, seo_title, seo_description,
      source_name, source_url, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'published', ?, ?, ?, ?, ?)
  `);

  for (const feed of NEWS_FEEDS) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 7000);
      const res = await fetch(feed.url, {
        signal: controller.signal,
        headers: { "User-Agent": "WinnerjitPortfolioBot/1.0" },
        cache: "no-store",
      });
      clearTimeout(timeout);

      if (!res.ok) continue;
      checkedFeeds++;
      const xml = await res.text();
      const items = parseRssItems(xml, 2);

      for (const item of items) {
        const slug = slugify(item.title).slice(0, 80);
        if (!slug) continue;

        const existing = db
          .prepare("SELECT id FROM insights WHERE slug = ? OR source_url = ?")
          .get(slug, item.link) as { id: number } | undefined;
        if (existing) continue;

        const { excerpt, paragraphs } = await generateAiPerspective(
          item.title,
          feed.category,
          feed.sourceName,
          item.description
        );

        const now = new Date().toISOString();
        const info = insertStmt.run(
          slug,
          item.title,
          feed.category,
          JSON.stringify([feed.category, feed.sourceName]),
          excerpt,
          JSON.stringify(paragraphs),
          "3 min read",
          `Curated · ${feed.sourceName}`,
          `${item.title} | Winnerjit Singh Rathor`,
          excerpt,
          feed.sourceName,
          item.link,
          now
        );

        if (info.changes > 0) {
          added++;
        }
      }
    } catch {
      // Skip unreachable feed gracefully
    }
  }

  db.prepare(
    "INSERT OR REPLACE INTO site_settings (key, value) VALUES ('last_news_sync', ?)"
  ).run(new Date().toISOString());

  if (added > 0) {
    logActivity("Auto-synced tech & AI news", "insight", `${added} new posts`);
  }

  return { added, checkedFeeds };
}
