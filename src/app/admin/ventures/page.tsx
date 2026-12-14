import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getAllVentures } from "@/lib/cms";
import { AdminShell } from "@/components/admin/AdminShell";
import { VenturesManager } from "@/components/admin/VenturesManager";

export default async function AdminVenturesPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");
  const ventures = getAllVentures();

  return (
    <AdminShell userEmail={session.email}>
      <VenturesManager initialVentures={ventures} />
    </AdminShell>
  );
}
