import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getAllExperiences } from "@/lib/cms";
import { getDb, logActivity } from "@/lib/db";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ experiences: getAllExperiences() });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const organization = String(body.organization || "").trim();
    const position = String(body.position || "").trim();
    const period = String(body.period || "").trim();
    const sector = String(body.sector || "").trim();
    const description = String(body.description || "").trim();

    if (!organization || !position || !period) {
      return NextResponse.json(
        { error: "Organization, position, and period are required." },
        { status: 400 }
      );
    }

    const db = getDb();
    const now = new Date().toISOString();
    const res = db
      .prepare(
        "INSERT INTO experiences (organization, position, period, sector, description, display_order, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)"
      )
      .run(organization, position, period, sector, description, 99, now);

    logActivity("Added experience", "experience", `${position} at ${organization}`);
    return NextResponse.json({ success: true, id: Number(res.lastInsertRowid) }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to add experience." }, { status: 500 });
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
  db.prepare("DELETE FROM experiences WHERE id = ?").run(id);
  logActivity("Deleted experience", "experience", `ID ${id}`);
  return NextResponse.json({ success: true });
}
