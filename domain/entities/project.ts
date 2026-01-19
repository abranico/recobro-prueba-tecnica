import { ProjectStatus } from "../enums/project-status";

export interface Project {
  id: string;
  name: string;
  status: ProjectStatus;
}
