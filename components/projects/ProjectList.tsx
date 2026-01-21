import * as projectService from "@/services/project.service";

import ProjectItem from "./ProjectItem";
import { Tenant } from "@/domain/entities/tenant";

interface Props {
  tenant: Tenant;
}

const ProjectList = async ({ tenant }: Props) => {
  const projects = await projectService.getAllProjects(tenant.id);

  return projects.map((project) => (
    <ProjectItem key={project.id} project={project} tenant={tenant} />
  ));
};

export default ProjectList;
