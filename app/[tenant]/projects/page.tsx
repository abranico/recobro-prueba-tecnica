import * as tenantService from "@/services/tenant.service";
import * as projectService from "@/services/project.service";

import PageHeader from "@/components/layout/page-header";
import ListOfProjects from "@/components/projects/ProjectList";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import ProjectSkeleton from "@/components/projects/ProjectSkeleton";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
};

interface Props {
  params: Promise<{
    tenant: string;
  }>;
}

export default async function ProjectsPage({ params }: Props) {
  const { tenant: tenantSlug } = await params;

  const tenant = await tenantService.getTenantBySlug(tenantSlug);
  if (!tenant) return notFound();

  const projectCount = await projectService.getProjectCount(tenant.id);
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <PageHeader
        title="Proyectos"
        description={`Listado de proyectos de ${tenant.name}`}
      />

      <p className=" text-gray-500  my-2">
        {projectCount} {projectCount === 1 ? "proyecto" : "proyectos"}
      </p>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Suspense fallback={<ProjectSkeleton size={projectCount} />}>
          <ListOfProjects tenant={tenant} />
        </Suspense>
      </ul>
    </div>
  );
}
