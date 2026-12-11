import { projects } from "../mock/projects";
import { createRepository } from "./createRepository";

export const projectRepository = createRepository(
  "taskflow_projects",
  projects
);
