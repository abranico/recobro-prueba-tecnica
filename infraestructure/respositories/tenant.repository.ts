import { Tenant } from "@/domain/entities/tenant";
import { tenants } from "../data/db";
import { tenantMapper } from "../data/mappers/tenant.mapper";

export async function getTenantBySlug(slug: string): Promise<Tenant | null> {
  await new Promise((resolve) => setTimeout(resolve, 500));
  const tenant = tenants.find((tenant) => tenant.slug === slug);
  return tenant ? tenantMapper(tenant) : null;
}
