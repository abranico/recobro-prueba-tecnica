import { Project } from "@/domain/entities/project";
import { projects } from "../data/db";
import { projectMapper } from "../data/mappers/project";

export async function getAllProjects(tenantId: string): Promise<Project[]> {
  console.log("getAllProjects");
  await new Promise((resolve) => setTimeout(resolve, 1200));
  return projects
    .filter((project) => project.tenant_id === tenantId)
    .map(projectMapper);
}

export async function getProjectCount(tenantId: string): Promise<number> {
  console.log("getProjectCount");
  await new Promise((resolve) => setTimeout(resolve, 500));
  return projects.filter((project) => project.tenant_id === tenantId).length;
}

export async function getProjectById(id: string): Promise<Project | null> {
  console.log("getProjectById");
  await new Promise((resolve) => setTimeout(resolve, 1000));
  const project = projects.find((project) => project.id === id);
  return project ? projectMapper(project) : null;
}
