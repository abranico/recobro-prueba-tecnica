import { Project } from "@/domain/entities/project";
import { Tenant } from "@/domain/entities/tenant";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

interface Props {
  project: Project;
  tenant: Tenant;
}

const ProjectItem = ({ project, tenant }: Props) => {
  return (
    <li>
      <Link
        key={project.id}
        href={`/${tenant.slug}/projects/${project.id}`}
        className="flex justify-between items-center bg-white p-4 rounded-xl shadow hover:shadow-lg transition"
      >
        <div>
          <h2 className="text-xl font-semibold text-gray-700">
            {project.name}
          </h2>
          <span
            className={`mt-2 inline-block px-2 py-1 rounded text-sm font-medium ${
              project.status === "active"
                ? "bg-green-100 text-green-800"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            {project.status}
          </span>
        </div>

        <ArrowRight className="text-gray-400 w-5 h-5" />
      </Link>
    </li>
  );
};

export default ProjectItem;
