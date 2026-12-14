import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getAllExperiences } from "@/lib/cms";
import { AdminShell } from "@/components/admin/AdminShell";
import { ExperienceManager } from "@/components/admin/ExperienceManager";

export default async function AdminExperiencePage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  return (
    <AdminShell userEmail={session.email}>
      <ExperienceManager initialItems={getAllExperiences()} />
    </AdminShell>
  );
}
