import { ProjectStatus } from "@/domain/enums/project-status";
import { ProjectSchema } from "../schema/project.schema";
import { Project } from "@/domain/entities/project";

export const projectMapper = (projectSchema: ProjectSchema): Project => {
  return {
    id: projectSchema.id,
    tenantId: projectSchema.tenant_id,
    name: projectSchema.name,
    description: projectSchema.description,
    status:
      projectSchema.status === "active"
        ? ProjectStatus.ACTIVE
        : ProjectStatus.ARCHIVED,
  };
};
