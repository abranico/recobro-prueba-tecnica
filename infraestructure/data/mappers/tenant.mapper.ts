import { TenantSchema } from "../schema/tenant.schema";
import { Tenant } from "@/domain/entities/tenant";

export const tenantMapper = (tenantSchema: TenantSchema): Tenant => {
  return {
    id: tenantSchema.id,
    name: tenantSchema.name,
    slug: tenantSchema.slug,
  };
};
