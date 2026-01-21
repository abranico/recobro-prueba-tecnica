import { TenantSchema } from "./schema/tenant";
import { ProjectSchema } from "./schema/project";

export const tenants: TenantSchema[] = [
  {
    id: "9c3c5a4e-1f6e-4d9a-bb0d-8c9b2b1a7f31",
    name: "Acme",
    slug: "acme",
  },
  {
    id: "f2a1c8e4-7b2d-4e9a-9f6a-3d8c4a1e5b92",
    name: "Umbrella",
    slug: "umbrella",
  },
  {
    id: "6e7a9d1c-3b2f-4c8a-9e1d-0a4b6c8f2e55",
    name: "Daily Planet",
    slug: "daily-planet",
  },
];

export const projects: ProjectSchema[] = [
  {
    id: crypto.randomUUID(),
    tenant_id: "9c3c5a4e-1f6e-4d9a-bb0d-8c9b2b1a7f31",
    name: "Website Redesign",
    status: "active",
  },
  {
    id: crypto.randomUUID(),
    tenant_id: "9c3c5a4e-1f6e-4d9a-bb0d-8c9b2b1a7f31",
    name: "Internal Dashboard",
    status: "archived",
  },
  {
    id: crypto.randomUUID(),
    tenant_id: "f2a1c8e4-7b2d-4e9a-9f6a-3d8c4a1e5b92",
    name: "T-Virus Research",
    status: "active",
  },
  {
    id: crypto.randomUUID(),
    tenant_id: "6e7a9d1c-3b2f-4c8a-9e1d-0a4b6c8f2e55",
    name: "Investigative Reports",
    status: "active",
  },
];
