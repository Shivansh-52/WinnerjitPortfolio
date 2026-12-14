import React from "react";
import { notFound, redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getProjectById } from "@/lib/cms";
import { AdminShell } from "@/components/admin/AdminShell";
import { ProjectForm } from "@/components/admin/ProjectForm";

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  const { id } = await params;
  const project = getProjectById(Number(id));
  if (!project) notFound();

  return (
    <AdminShell userEmail={session.email}>
      <ProjectForm mode="edit" initialProject={project} />
    </AdminShell>
  );
}
