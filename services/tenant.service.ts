import * as tenantRepository from "@/infraestructure/respositories/tenant.repository";

export async function getTenantBySlug(slug: string) {
  return tenantRepository.getTenantBySlug(slug);
}
