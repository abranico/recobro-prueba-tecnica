import * as projectRepository from "@/infraestructure/respositories/project.repository";
import * as tenantRepository from "@/infraestructure/respositories/tenant.repository";

export async function getProjectCount(tenantId: string) {
  return projectRepository.getProjectCount(tenantId);
}

export async function getAllProjects(tenantId: string) {
  return projectRepository.getAllProjects(tenantId);
}

export async function getProjectById(tenantSlug: string, id: string) {
  const tenant = await tenantRepository.getTenantBySlug(tenantSlug);
  if (!tenant) return null;

  const project = await projectRepository.getProjectById(id);
  if (!project) return null;

  return project.tenantId === tenant.id ? project : null;
}
