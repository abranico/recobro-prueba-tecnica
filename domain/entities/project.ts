import { ProjectStatus } from "../enums/project-status";

export interface Project {
  id: string;
  tenantId: string;
  name: string;
  description: string;
  status: ProjectStatus;
}
