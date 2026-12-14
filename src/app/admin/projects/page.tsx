import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getAllProjects } from "@/lib/cms";
import { AdminShell } from "@/components/admin/AdminShell";
import { ProjectsManager } from "@/components/admin/ProjectsManager";

export default async function AdminProjectsPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  const projects = getAllProjects();

  return (
    <AdminShell userEmail={session.email}>
      <ProjectsManager initialProjects={projects} />
    </AdminShell>
  );
}
