import * as tenantService from "@/services/tenant.service";
import * as projectService from "@/services/project.service";

import PageHeader from "@/components/layout/page-header";
import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Dashboard",
};

interface Props {
  params: Promise<{
    tenant: string;
  }>;
}

export default async function Home({ params }: Props) {
  const { tenant: tenantSlug } = await params;

  const tenant = await tenantService.getTenantBySlug(tenantSlug);
  if (!tenant) return notFound();

  const projectCount = await projectService.getProjectCount(tenant.id);
  return (
    <>
      <PageHeader
        title="Dashboard"
        description={`Bienvenido al panel de control de ${tenant.name}`}
      />

      <main className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition">
          <h2 className="text-xl font-semibold text-gray-700">
            Total de proyectos
          </h2>
          <p className="text-gray-500 mt-2">
            {projectCount} {projectCount === 1 ? "proyecto" : "proyectos"}
          </p>
          <Link
            href={`/${tenant.slug}/projects`}
            className="mt-3 inline-block text-blue-600 hover:underline"
          >
            Ver proyectos
          </Link>
        </div>
      </main>
    </>
  );
}
