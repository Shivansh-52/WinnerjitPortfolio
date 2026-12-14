import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getAllInsights } from "@/lib/cms";
import { AdminShell } from "@/components/admin/AdminShell";
import { InsightsManager } from "@/components/admin/InsightsManager";

export default async function AdminInsightsPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  return (
    <AdminShell userEmail={session.email}>
      <InsightsManager initialInsights={getAllInsights()} />
    </AdminShell>
  );
}
