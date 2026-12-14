import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getAllVentures, slugify } from "@/lib/cms";
import { getDb, logActivity } from "@/lib/db";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ ventures: getAllVentures() });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const name = String(body.name || "").trim();
    const description = String(body.description || "").trim();
    if (!name || !description) {
      return NextResponse.json(
        { error: "Name and description are required." },
        { status: 400 }
      );
    }
    const slug = slugify(String(body.slug || name)) || `venture-${Date.now()}`;
    const db = getDb();
    const now = new Date().toISOString();
    const res = db
      .prepare(
        `INSERT INTO ventures (slug, name, status_label, tagline, description, tags, is_primary, display_order, seo_title, seo_description, canonical_url, noindex, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        slug,
        name,
        String(body.status_label || "Exploring Initiative"),
        String(body.tagline || ""),
        description,
        JSON.stringify(Array.isArray(body.tags) ? body.tags : []),
        body.is_primary ? 1 : 0,
        Number(body.display_order || 10),
        String(body.seo_title || `${name} | Winnerjit Singh Rathor`),
        String(body.seo_description || description),
        String(body.canonical_url || ""),
        body.noindex ? 1 : 0,
        now
      );
    logActivity("Added venture", "venture", name);
    return NextResponse.json({ success: true, id: Number(res.lastInsertRowid) }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to add venture." }, { status: 500 });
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
      return NextResponse.json({ error: "Venture ID required." }, { status: 400 });
    }
    const db = getDb();
    const now = new Date().toISOString();
    db.prepare(
      `UPDATE ventures SET name = ?, status_label = ?, tagline = ?, description = ?, tags = ?, seo_title = ?, seo_description = ?, noindex = ?, updated_at = ? WHERE id = ?`
    ).run(
      String(body.name || "").trim(),
      String(body.status_label || "Exploring Initiative"),
      String(body.tagline || ""),
      String(body.description || "").trim(),
      JSON.stringify(Array.isArray(body.tags) ? body.tags : []),
      String(body.seo_title || ""),
      String(body.seo_description || ""),
      body.noindex ? 1 : 0,
      now,
      id
    );
    logActivity("Updated venture", "venture", String(body.name || ""));
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to update venture." }, { status: 500 });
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
  db.prepare("DELETE FROM ventures WHERE id = ?").run(id);
  logActivity("Deleted venture", "venture", `ID ${id}`);
  return NextResponse.json({ success: true });
}
