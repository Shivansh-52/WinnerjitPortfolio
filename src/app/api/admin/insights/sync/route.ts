import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { syncAiAndTechNews } from "@/lib/newsSync";

export async function POST() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const result = await syncAiAndTechNews();
  return NextResponse.json({
    success: true,
    ...result,
  });
}
