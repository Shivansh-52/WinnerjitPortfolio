import { NextResponse } from "next/server";
import { syncAiAndTechNews } from "@/lib/newsSync";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (secret) {
    const { searchParams } = new URL(request.url);
    if (searchParams.get("secret") !== secret) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  const result = await syncAiAndTechNews();
  return NextResponse.json({ success: true, ...result });
}
