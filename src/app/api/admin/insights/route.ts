import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getAllInsights, slugify } from "@/lib/cms";
import { getDb, logActivity } from "@/lib/db";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ insights: getAllInsights() });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const title = String(body.title || "").trim();
    const category = String(body.category || "").trim();
    const excerpt = String(body.excerpt || "").trim();
    const contentParagraphs = Array.isArray(body.content)
      ? body.content.map(String)
      : String(body.content || "")
          .split(/\n\n+/)
          .map((p) => p.trim())
          .filter(Boolean);

    if (!title || !category || !excerpt || contentParagraphs.length === 0) {
      return NextResponse.json(
        { error: "Title, category, excerpt, and article content are required." },
        { status: 400 }
      );
    }

    const slug = slugify(String(body.slug || title)) || `article-${Date.now()}`;
    const status = body.status === "draft" ? "draft" : "published";
    const now = new Date().toISOString();
    const db = getDb();
    const res = db
      .prepare(
        `INSERT INTO insights (slug, title, category, tags, excerpt, content, read_time, published_label, featured_image, image_alt, status, seo_title, seo_description, canonical_url, social_title, social_description, noindex, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        slug,
        title,
        category,
        JSON.stringify(Array.isArray(body.tags) ? body.tags : [category]),
        excerpt,
        JSON.stringify(contentParagraphs),
        String(body.read_time || "5 min read"),
        String(body.published_label || category),
        String(body.featured_image || ""),
        String(body.image_alt || `${title} cover image`),
        status,
        String(body.seo_title || `${title} | Winnerjit Singh Rathor`),
        String(body.seo_description || excerpt),
        String(body.canonical_url || ""),
        String(body.social_title || ""),
        String(body.social_description || ""),
        body.noindex ? 1 : 0,
        now
      );

    logActivity(
      status === "published" ? "Published article" : "Saved draft article",
      "insight",
      title
    );
    return NextResponse.json({ success: true, id: Number(res.lastInsertRowid), slug }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to save article." }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const id = Number(body.id);
    if (!id) {
      return NextResponse.json({ error: "Article ID required." }, { status: 400 });
    }
    const db = getDb();
    const status = body.status === "draft" ? "draft" : "published";
    db.prepare("UPDATE insights SET status = ?, updated_at = ? WHERE id = ?").run(
      status,
      new Date().toISOString(),
      id
    );
    logActivity(`Marked article as ${status}`, "insight", `ID ${id}`);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to update article." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const id = Number(searchParams.get("id"));
  if (!id) {
    return NextResponse.json({ error: "ID required." }, { status: 400 });
  }
  const db = getDb();
  db.prepare("DELETE FROM insights WHERE id = ?").run(id);
  logActivity("Deleted article", "insight", `ID ${id}`);
  return NextResponse.json({ success: true });
}
