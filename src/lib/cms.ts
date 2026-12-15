import { getDb } from "./db";

export interface ProjectRecord {
  id: number;
  title: string;
  slug: string;
  thumbnail_url: string;
  gallery_images: string[];
  short_description: string;
  full_description: string;
  category: string;
  technologies: string[];
  key_features: string[];
  challenges_solutions: string;
  live_url: string;
  github_url: string;
  completion_date: string;
  project_status: string;
  status: "published" | "draft";
  featured: boolean;
  display_order: number;
  seo_title: string;
  seo_description: string;
  canonical_url: string;
  image_alt: string;
  social_title: string;
  social_description: string;
  noindex: boolean;
  created_at: string;
  updated_at: string;
}

export interface VentureRecord {
  id: number;
  slug: string;
  name: string;
  status_label: string;
  tagline: string;
  description: string;
  tags: string[];
  is_primary: boolean;
  display_order: number;
  seo_title: string;
  seo_description: string;
  canonical_url: string;
  noindex: boolean;
  updated_at: string;
}

export interface ExperienceRecord {
  id: number;
  organization: string;
  position: string;
  period: string;
  sector: string;
  description: string;
  display_order: number;
  updated_at: string;
}

export interface InsightRecord {
  id: number;
  slug: string;
  title: string;
  category: string;
  tags: string[];
  excerpt: string;
  content: string[];
  read_time: string;
  published_label: string;
  featured_image: string;
  image_alt: string;
  status: "published" | "draft";
  seo_title: string;
  seo_description: string;
  canonical_url: string;
  social_title: string;
  social_description: string;
  noindex: boolean;
  source_name: string;
  source_url: string;
  updated_at: string;
}

function safeJsonArray(raw: unknown): string[] {
  if (Array.isArray(raw)) return raw.map(String);
  if (typeof raw !== "string" || !raw.trim()) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function mapProjectRow(row: Record<string, unknown>): ProjectRecord {
  return {
    id: Number(row.id),
    title: String(row.title || ""),
    slug: String(row.slug || ""),
    thumbnail_url: String(row.thumbnail_url || ""),
    gallery_images: safeJsonArray(row.gallery_images),
    short_description: String(row.short_description || ""),
    full_description: String(row.full_description || ""),
    category: String(row.category || ""),
    technologies: safeJsonArray(row.technologies),
    key_features: safeJsonArray(row.key_features),
    challenges_solutions: String(row.challenges_solutions || ""),
    live_url: String(row.live_url || ""),
    github_url: String(row.github_url || ""),
    completion_date: String(row.completion_date || ""),
    project_status: String(row.project_status || "Completed"),
    status: row.status === "published" ? "published" : "draft",
    featured: Boolean(row.featured),
    display_order: Number(row.display_order || 0),
    seo_title: String(row.seo_title || ""),
    seo_description: String(row.seo_description || ""),
    canonical_url: String(row.canonical_url || ""),
    image_alt: String(row.image_alt || ""),
    social_title: String(row.social_title || ""),
    social_description: String(row.social_description || ""),
    noindex: Boolean(row.noindex),
    created_at: String(row.created_at || ""),
    updated_at: String(row.updated_at || ""),
  };
}

export function getPublishedProjects(): ProjectRecord[] {
  const db = getDb();
  const rows = db
    .prepare(
      "SELECT * FROM projects WHERE status = 'published' ORDER BY featured DESC, display_order ASC, id DESC"
    )
    .all() as Record<string, unknown>[];
  return rows.map(mapProjectRow);
}

export function getAllProjects(): ProjectRecord[] {
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM projects ORDER BY display_order ASC, id DESC")
    .all() as Record<string, unknown>[];
  return rows.map(mapProjectRow);
}

export function getProjectById(id: number): ProjectRecord | null {
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM projects WHERE id = ?")
    .get(id) as Record<string, unknown> | undefined;
  return row ? mapProjectRow(row) : null;
}

export function getPublishedProjectBySlug(slug: string): ProjectRecord | null {
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM projects WHERE slug = ? AND status = 'published'")
    .get(slug) as Record<string, unknown> | undefined;
  return row ? mapProjectRow(row) : null;
}

export function getAllVentures(): VentureRecord[] {
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM ventures ORDER BY is_primary DESC, display_order ASC, id ASC")
    .all() as Record<string, unknown>[];
  return rows.map((r) => ({
    id: Number(r.id),
    slug: String(r.slug || ""),
    name: String(r.name || ""),
    status_label: String(r.status_label || "Exploring Initiative"),
    tagline: String(r.tagline || ""),
    description: String(r.description || ""),
    tags: safeJsonArray(r.tags),
    is_primary: Boolean(r.is_primary),
    display_order: Number(r.display_order || 0),
    seo_title: String(r.seo_title || ""),
    seo_description: String(r.seo_description || ""),
    canonical_url: String(r.canonical_url || ""),
    noindex: Boolean(r.noindex),
    updated_at: String(r.updated_at || ""),
  }));
}

export function getVentureBySlug(slug: string): VentureRecord | null {
  return getAllVentures().find((v) => v.slug === slug) || null;
}

export function getAllExperiences(): ExperienceRecord[] {
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM experiences ORDER BY display_order ASC, id ASC")
    .all() as Record<string, unknown>[];
  return rows.map((r) => ({
    id: Number(r.id),
    organization: String(r.organization || ""),
    position: String(r.position || ""),
    period: String(r.period || ""),
    sector: String(r.sector || ""),
    description: String(r.description || ""),
    display_order: Number(r.display_order || 0),
    updated_at: String(r.updated_at || ""),
  }));
}

function mapInsightRow(r: Record<string, unknown>): InsightRecord {
  return {
    id: Number(r.id),
    slug: String(r.slug || ""),
    title: String(r.title || ""),
    category: String(r.category || ""),
    tags: safeJsonArray(r.tags),
    excerpt: String(r.excerpt || ""),
    content: safeJsonArray(r.content),
    read_time: String(r.read_time || "5 min read"),
    published_label: String(r.published_label || ""),
    featured_image: String(r.featured_image || ""),
    image_alt: String(r.image_alt || ""),
    status: r.status === "published" ? "published" : "draft",
    seo_title: String(r.seo_title || ""),
    seo_description: String(r.seo_description || ""),
    canonical_url: String(r.canonical_url || ""),
    social_title: String(r.social_title || ""),
    social_description: String(r.social_description || ""),
    noindex: Boolean(r.noindex),
    source_name: String(r.source_name || ""),
    source_url: String(r.source_url || ""),
    updated_at: String(r.updated_at || ""),
  };
}

export function getPublishedInsights(): InsightRecord[] {
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM insights WHERE status = 'published' ORDER BY id DESC")
    .all() as Record<string, unknown>[];
  return rows.map(mapInsightRow);
}

export function getAllInsights(): InsightRecord[] {
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM insights ORDER BY id DESC")
    .all() as Record<string, unknown>[];
  return rows.map(mapInsightRow);
}

export function getPublishedInsightBySlug(slug: string): InsightRecord | null {
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM insights WHERE slug = ? AND status = 'published'")
    .get(slug) as Record<string, unknown> | undefined;
  return row ? mapInsightRow(row) : null;
}

export function getSiteSettings(): Record<string, string> {
  const db = getDb();
  const rows = db.prepare("SELECT key, value FROM site_settings").all() as {
    key: string;
    value: string;
  }[];
  const result: Record<string, string> = {};
  for (const row of rows) {
    result[row.key] = row.value;
  }
  return result;
}

export function getRecentActivity(limit = 8) {
  const db = getDb();
  return db
    .prepare("SELECT * FROM activity_logs ORDER BY id DESC LIMIT ?")
    .all(limit) as {
    id: number;
    action: string;
    entity_type: string;
    entity_title: string;
    created_at: string;
  }[];
}
