import * as projectService from "@/services/project.service";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{
    tenant: string;
    id: string;
  }>;
}

export const generateMetadata = async ({ params }: Props) => {
  const { tenant, id } = await params;
  const project = await projectService.getProjectById(tenant, id);
  if (!project) return notFound();

  return {
    title: project.name,
  };
};

export default async function ProjectDetailPage({ params }: Props) {
  const { tenant, id } = await params;
  const project = await projectService.getProjectById(tenant, id);
  if (!project) return notFound();

  return (
    <div className=" bg-gray-50 p-6">
      <header className="mb-6">
        <Link
          href={`/${tenant}/projects`}
          className="mb-6 flex items-center gap-2 hover:text-gray-600"
        >
          <ArrowLeft size={18} /> Volver
        </Link>
        <h1 className="text-3xl font-bold text-gray-800">{project.name}</h1>
        <span
          className={`mt-2 inline-block px-3 py-1 rounded text-sm font-medium ${
            project.status === "active"
              ? "bg-green-100 text-green-800"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          {project.status}
        </span>
      </header>

      <main className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold text-gray-700 mb-2">
          Descripción
        </h2>
        <p className="text-gray-600">{project.description}</p>
      </main>
    </div>
  );
}
