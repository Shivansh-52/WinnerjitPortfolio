import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getDb, logActivity } from "@/lib/db";

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as { orderedIds?: number[] };
    const orderedIds = Array.isArray(body.orderedIds) ? body.orderedIds : [];
    const db = getDb();
    const stmt = db.prepare("UPDATE projects SET display_order = ? WHERE id = ?");
    orderedIds.forEach((id, index) => {
      stmt.run(index + 1, Number(id));
    });
    logActivity("Reordered projects", "project", `${orderedIds.length} items`);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to reorder projects." },
      { status: 400 }
    );
  }
}
