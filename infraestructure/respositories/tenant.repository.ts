import { Tenant } from "@/domain/entities/tenant";
import { tenants } from "../data/db";
import { tenantMapper } from "../data/mappers/tenant.mapper";

export async function getTenantBySlug(slug: string): Promise<Tenant | null> {
  const tenant = tenants.find((tenant) => tenant.slug === slug);
  return tenant ? tenantMapper(tenant) : null;
}
