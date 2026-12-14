import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getProjectById, slugify } from "@/lib/cms";
import { getDb, logActivity } from "@/lib/db";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  const project = getProjectById(Number(id));
  if (!project) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }
  return NextResponse.json({ project });
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const numericId = Number(id);
  const existing = getProjectById(numericId);
  if (!existing) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const title =
      body.title !== undefined ? String(body.title).trim() : existing.title;
    const requestedSlug =
      body.slug !== undefined ? slugify(String(body.slug)) : existing.slug;
    const newSlug = requestedSlug || existing.slug;

    const db = getDb();
    if (newSlug !== existing.slug) {
      const conflict = db
        .prepare("SELECT id FROM projects WHERE slug = ? AND id != ?")
        .get(newSlug, numericId) as { id: number } | undefined;
      if (conflict) {
        return NextResponse.json(
          { error: "Another project already uses this URL slug." },
          { status: 409 }
        );
      }
      // Automatically record redirect when a published project's slug changes (Section 20.D)
      if (existing.status === "published") {
        db.prepare(
          "INSERT OR REPLACE INTO redirects (from_path, to_path, status_code) VALUES (?, ?, 301)"
        ).run(`/projects/${existing.slug}`, `/projects/${newSlug}`);
      }
    }

    const nextStatus =
      body.status !== undefined
        ? body.status === "published"
          ? "published"
          : "draft"
        : existing.status;

    const now = new Date().toISOString();
    db.prepare(
      `UPDATE projects SET
        title = ?, slug = ?, thumbnail_url = ?, gallery_images = ?,
        short_description = ?, full_description = ?, category = ?,
        technologies = ?, key_features = ?, challenges_solutions = ?,
        live_url = ?, github_url = ?, completion_date = ?, project_status = ?,
        status = ?, featured = ?, display_order = ?,
        seo_title = ?, seo_description = ?, canonical_url = ?,
        image_alt = ?, social_title = ?, social_description = ?, noindex = ?,
        updated_at = ?
      WHERE id = ?`
    ).run(
      title,
      newSlug,
      body.thumbnail_url !== undefined
        ? String(body.thumbnail_url)
        : existing.thumbnail_url,
      body.gallery_images !== undefined
        ? JSON.stringify(
            Array.isArray(body.gallery_images) ? body.gallery_images : []
          )
        : JSON.stringify(existing.gallery_images),
      body.short_description !== undefined
        ? String(body.short_description).trim()
        : existing.short_description,
      body.full_description !== undefined
        ? String(body.full_description).trim()
        : existing.full_description,
      body.category !== undefined
        ? String(body.category).trim()
        : existing.category,
      body.technologies !== undefined
        ? JSON.stringify(Array.isArray(body.technologies) ? body.technologies : [])
        : JSON.stringify(existing.technologies),
      body.key_features !== undefined
        ? JSON.stringify(Array.isArray(body.key_features) ? body.key_features : [])
        : JSON.stringify(existing.key_features),
      body.challenges_solutions !== undefined
        ? String(body.challenges_solutions)
        : existing.challenges_solutions,
      body.live_url !== undefined ? String(body.live_url) : existing.live_url,
      body.github_url !== undefined
        ? String(body.github_url)
        : existing.github_url,
      body.completion_date !== undefined
        ? String(body.completion_date)
        : existing.completion_date,
      body.project_status !== undefined
        ? String(body.project_status)
        : existing.project_status,
      nextStatus,
      body.featured !== undefined
        ? body.featured
          ? 1
          : 0
        : existing.featured
        ? 1
        : 0,
      body.display_order !== undefined
        ? Number(body.display_order)
        : existing.display_order,
      body.seo_title !== undefined ? String(body.seo_title) : existing.seo_title,
      body.seo_description !== undefined
        ? String(body.seo_description)
        : existing.seo_description,
      body.canonical_url !== undefined
        ? String(body.canonical_url)
        : existing.canonical_url,
      body.image_alt !== undefined ? String(body.image_alt) : existing.image_alt,
      body.social_title !== undefined
        ? String(body.social_title)
        : existing.social_title,
      body.social_description !== undefined
        ? String(body.social_description)
        : existing.social_description,
      body.noindex !== undefined
        ? body.noindex
          ? 1
          : 0
        : existing.noindex
        ? 1
        : 0,
      now,
      numericId
    );

    logActivity("Updated project", "project", title);
    return NextResponse.json({ success: true, project: getProjectById(numericId) });
  } catch {
    return NextResponse.json(
      { error: "Failed to update project." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const numericId = Number(id);
  const existing = getProjectById(numericId);
  if (!existing) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }

  const db = getDb();
  db.prepare("DELETE FROM projects WHERE id = ?").run(numericId);
  logActivity("Deleted project", "project", existing.title);

  return NextResponse.json({ success: true });
}
