import { tasks } from "../mock/tasks";
import { createRepository } from "./createRepository";

export const taskRepository = createRepository(
  "taskflow_tasks",
  tasks
);