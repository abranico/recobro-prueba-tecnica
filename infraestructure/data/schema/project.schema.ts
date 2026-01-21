export interface ProjectSchema {
  id: string;
  tenant_id: string;
  name: string;
  description: string;
  status: "active" | "archived";
}
