import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getAllProjects, slugify } from "@/lib/cms";
import { getDb, logActivity } from "@/lib/db";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ projects: getAllProjects() });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const title = String(body.title || "").trim();
    const shortDescription = String(body.short_description || "").trim();
    const fullDescription = String(body.full_description || "").trim();
    const category = String(body.category || "").trim();

    if (!title || !shortDescription || !fullDescription || !category) {
      return NextResponse.json(
        {
          error:
            "Title, category, short description, and full description are required.",
        },
        { status: 400 }
      );
    }

    const baseSlug = slugify(String(body.slug || title)) || `project-${Date.now()}`;
    const db = getDb();
    const existing = db
      .prepare("SELECT id FROM projects WHERE slug = ?")
      .get(baseSlug) as { id: number } | undefined;
    const finalSlug = existing ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

    const maxOrder = db
      .prepare("SELECT COALESCE(MAX(display_order), 0) as maxOrder FROM projects")
      .get() as { maxOrder: number };

    const now = new Date().toISOString();
    const status = body.status === "published" ? "published" : "draft";

    const result = db
      .prepare(
        `INSERT INTO projects (
          title, slug, thumbnail_url, gallery_images, short_description, full_description,
          category, technologies, key_features, challenges_solutions, live_url, github_url,
          completion_date, project_status, status, featured, display_order,
          seo_title, seo_description, canonical_url, image_alt, social_title, social_description, noindex,
          created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        title,
        finalSlug,
        String(body.thumbnail_url || ""),
        JSON.stringify(Array.isArray(body.gallery_images) ? body.gallery_images : []),
        shortDescription,
        fullDescription,
        category,
        JSON.stringify(Array.isArray(body.technologies) ? body.technologies : []),
        JSON.stringify(Array.isArray(body.key_features) ? body.key_features : []),
        String(body.challenges_solutions || ""),
        String(body.live_url || ""),
        String(body.github_url || ""),
        String(body.completion_date || ""),
        String(body.project_status || "Completed"),
        status,
        body.featured ? 1 : 0,
        maxOrder.maxOrder + 1,
        String(body.seo_title || `${title} | Winnerjit Singh Rathor`),
        String(body.seo_description || shortDescription),
        String(body.canonical_url || ""),
        String(body.image_alt || `${title} project preview`),
        String(body.social_title || ""),
        String(body.social_description || ""),
        body.noindex ? 1 : 0,
        now,
        now
      );

    logActivity(
      status === "published" ? "Published project" : "Created draft project",
      "project",
      title
    );

    return NextResponse.json(
      { success: true, id: Number(result.lastInsertRowid), slug: finalSlug },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to create project." },
      { status: 500 }
    );
  }
}
