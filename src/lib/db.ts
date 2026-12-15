import { DatabaseSync } from "node:sqlite";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import {
  EXPERIENCE_TIMELINE,
  INSIGHT_ARTICLES,
  VENTURES,
} from "@/data/portfolio";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "portfolio.db");

declare global {
  // eslint-disable-next-line no-var
  var __wjrDb: DatabaseSync | undefined;
}

export function hashPassword(password: string, existingSalt?: string): string {
  const salt = existingSalt || crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const [salt, keyHex] = storedHash.split(":");
  if (!salt || !keyHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(keyHex, "hex");
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

function initSchema(db: DatabaseSync) {
  db.exec(`
    PRAGMA busy_timeout = 5000;
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS admin_users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      name TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      thumbnail_url TEXT DEFAULT '',
      gallery_images TEXT DEFAULT '[]',
      short_description TEXT NOT NULL,
      full_description TEXT NOT NULL,
      category TEXT NOT NULL,
      technologies TEXT DEFAULT '[]',
      key_features TEXT DEFAULT '[]',
      challenges_solutions TEXT DEFAULT '',
      live_url TEXT DEFAULT '',
      github_url TEXT DEFAULT '',
      completion_date TEXT DEFAULT '',
      project_status TEXT DEFAULT 'Completed',
      status TEXT NOT NULL DEFAULT 'draft',
      featured INTEGER NOT NULL DEFAULT 0,
      display_order INTEGER NOT NULL DEFAULT 0,
      seo_title TEXT DEFAULT '',
      seo_description TEXT DEFAULT '',
      canonical_url TEXT DEFAULT '',
      image_alt TEXT DEFAULT '',
      social_title TEXT DEFAULT '',
      social_description TEXT DEFAULT '',
      noindex INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS ventures (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      status_label TEXT NOT NULL,
      tagline TEXT DEFAULT '',
      description TEXT NOT NULL,
      tags TEXT DEFAULT '[]',
      is_primary INTEGER NOT NULL DEFAULT 0,
      display_order INTEGER NOT NULL DEFAULT 0,
      seo_title TEXT DEFAULT '',
      seo_description TEXT DEFAULT '',
      canonical_url TEXT DEFAULT '',
      noindex INTEGER NOT NULL DEFAULT 0,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS experiences (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      organization TEXT NOT NULL,
      position TEXT NOT NULL,
      period TEXT NOT NULL,
      sector TEXT NOT NULL,
      description TEXT NOT NULL,
      display_order INTEGER NOT NULL DEFAULT 0,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS insights (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      tags TEXT DEFAULT '[]',
      excerpt TEXT NOT NULL,
      content TEXT NOT NULL DEFAULT '[]',
      read_time TEXT DEFAULT '5 min read',
      published_label TEXT DEFAULT '',
      featured_image TEXT DEFAULT '',
      image_alt TEXT DEFAULT '',
      status TEXT NOT NULL DEFAULT 'published',
      seo_title TEXT DEFAULT '',
      seo_description TEXT DEFAULT '',
      canonical_url TEXT DEFAULT '',
      social_title TEXT DEFAULT '',
      social_description TEXT DEFAULT '',
      noindex INTEGER NOT NULL DEFAULT 0,
      source_name TEXT DEFAULT '',
      source_url TEXT DEFAULT '',
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS site_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS redirects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      from_path TEXT UNIQUE NOT NULL,
      to_path TEXT NOT NULL,
      status_code INTEGER NOT NULL DEFAULT 301
    );

    CREATE TABLE IF NOT EXISTS activity_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      action TEXT NOT NULL,
      entity_type TEXT NOT NULL,
      entity_title TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
  `);

  // Safe migration for existing databases
  try {
    db.exec("ALTER TABLE insights ADD COLUMN source_name TEXT DEFAULT ''");
  } catch {}
  try {
    db.exec("ALTER TABLE insights ADD COLUMN source_url TEXT DEFAULT ''");
  } catch {}
}

function seedInitialData(db: DatabaseSync) {
  const now = new Date().toISOString();

  // Seed default admin user if none exists
  const adminCount = db
    .prepare("SELECT COUNT(*) as count FROM admin_users")
    .get() as { count: number };

  if (adminCount.count === 0) {
    const email = (
      process.env.ADMIN_EMAIL || "admin@winnerjit.com"
    ).toLowerCase();
    const password = process.env.ADMIN_PASSWORD || "Winnerjit@Admin2026";
    db.prepare(
      "INSERT OR IGNORE INTO admin_users (email, password_hash, name, created_at) VALUES (?, ?, ?, ?)"
    ).run(email, hashPassword(password), "Winnerjit Singh Rathor", now);
  }

  // Seed ventures if empty
  const ventureCount = db
    .prepare("SELECT COUNT(*) as count FROM ventures")
    .get() as { count: number };

  if (ventureCount.count === 0) {
    const stmt = db.prepare(`
      INSERT OR IGNORE INTO ventures (slug, name, status_label, tagline, description, tags, is_primary, display_order, seo_title, seo_description, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    VENTURES.forEach((v, idx) => {
      stmt.run(
        v.id,
        v.name,
        v.status,
        v.tagline || "",
        v.description,
        JSON.stringify(v.tags),
        v.isPrimary ? 1 : 0,
        idx + 1,
        `${v.name} | Winnerjit Singh Rathor`,
        v.description,
        now
      );
    });
  }

  // Seed experiences if empty
  const expCount = db
    .prepare("SELECT COUNT(*) as count FROM experiences")
    .get() as { count: number };

  if (expCount.count === 0) {
    const stmt = db.prepare(`
      INSERT INTO experiences (organization, position, period, sector, description, display_order, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    EXPERIENCE_TIMELINE.forEach((e, idx) => {
      stmt.run(
        e.organization,
        e.position,
        e.period,
        e.sector,
        e.description,
        idx + 1,
        now
      );
    });
  }

  // Seed insights if empty
  const insightCount = db
    .prepare("SELECT COUNT(*) as count FROM insights")
    .get() as { count: number };

  if (insightCount.count === 0) {
    const stmt = db.prepare(`
      INSERT OR IGNORE INTO insights (slug, title, category, tags, excerpt, content, read_time, published_label, status, seo_title, seo_description, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'published', ?, ?, ?)
    `);
    INSIGHT_ARTICLES.forEach((a) => {
      stmt.run(
        a.slug,
        a.title,
        a.category,
        JSON.stringify([a.category, a.publishedLabel]),
        a.excerpt,
        JSON.stringify(a.content),
        a.readTime,
        a.publishedLabel,
        `${a.title} | Winnerjit Singh Rathor`,
        a.excerpt,
        now
      );
    });
  }

  // Seed default settings if empty
  const defaultSettings: Record<string, string> = {
    site_url: process.env.NEXT_PUBLIC_SITE_URL || "https://winnerjit.com",
    contact_email: "",
    contact_phone: "",
    contact_location: "",
    linkedin_url: "",
    x_url: "",
    github_url: "",
    ga4_measurement_id: process.env.NEXT_PUBLIC_GA_ID || "",
    gtm_id: "",
    gsc_verification: "",
    bing_verification: "",
    stat_years_tech: "11+",
    stat_solutions_team: "100+",
    stat_years_edu: "8",
    hero_badge: "AI & Business Technology Strategist",
    hero_headline_prefix: "I solve",
    hero_headline_highlight: "business problems.",
    hero_headline_suffix: "Technology is how I do it.",
    hero_intro:
      "I help ambitious businesses rethink how they operate, embrace artificial intelligence and turn complex challenges into opportunities for growth.",
    hero_quote: "Don't start with technology. Start with the problem.",
    hero_image: "/images/winnerjit-hero-cutout.png",
    about_headline_prefix: "Curiosity started it.",
    about_headline_highlight: "Problem solving keeps it going.",
    about_bio:
      "I'm Winnerjit Singh Rathor — an entrepreneur, technology professional, former professor and business technology strategist. Across enterprise systems, federal platforms, eight years teaching at Algonquin College and over 100 global solutions delivered through Waho Innovations, I've learned that understanding a problem is more valuable than knowing a hundred ways to solve it.",
    about_image: "/images/winnerjit-portrait.jpg",
    expertise_subtitle:
      "A blend of technology, strategy and execution to solve real-world problems and create long-term value.",
    how_subtitle:
      "A five-step approach to solving business challenges with clarity, feasibility, and measurable impact.",
    ventures_subtitle:
      "Implementation, product development, and exploratory AI initiatives led through Waho Innovations.",
    experience_subtitle:
      "Over a decade across enterprise software, government web systems, higher education, and entrepreneurship.",
    insights_subtitle:
      "Thoughts on AI, business transformation, startup strategy, product innovation, and intelligent automation.",
    cta_headline: "Bring me a problem. Let's find a solution.",
    cta_subtitle:
      "You don't need a detailed specification or a fully developed roadmap. Let's start with a strategic conversation about your business challenge.",
  };

  const insertSetting = db.prepare(
    "INSERT OR IGNORE INTO site_settings (key, value) VALUES (?, ?)"
  );
  for (const [k, v] of Object.entries(defaultSettings)) {
    insertSetting.run(k, v);
  }
}

export function getDb(): DatabaseSync {
  if (!global.__wjrDb) {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    const db = new DatabaseSync(DB_PATH);
    initSchema(db);
    seedInitialData(db);
    global.__wjrDb = db;
  }
  return global.__wjrDb;
}

export function logActivity(
  action: string,
  entityType: string,
  entityTitle: string
) {
  const db = getDb();
  db.prepare(
    "INSERT INTO activity_logs (action, entity_type, entity_title, created_at) VALUES (?, ?, ?, ?)"
  ).run(action, entityType, entityTitle, new Date().toISOString());
}
