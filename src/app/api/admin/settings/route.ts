import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getSiteSettings } from "@/lib/cms";
import { getDb, logActivity } from "@/lib/db";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ settings: getSiteSettings() });
}

export async function PATCH(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await request.json()) as Record<string, string>;
    const db = getDb();
    const stmt = db.prepare(
      "INSERT OR REPLACE INTO site_settings (key, value) VALUES (?, ?)"
    );
    for (const [key, value] of Object.entries(body)) {
      if (typeof value === "string") {
        stmt.run(key, value.trim());
      }
    }
    logActivity("Updated site & SEO settings", "settings", "Configuration");
    return NextResponse.json({ success: true, settings: getSiteSettings() });
  } catch {
    return NextResponse.json(
      { error: "Failed to update settings." },
      { status: 500 }
    );
  }
}
