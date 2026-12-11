import { workspaces } from "../mock/workspaces";
import { createRepository } from "./createRepository";

export const workspaceRepository = createRepository(
  "taskflow_workspaces",
  workspaces
);