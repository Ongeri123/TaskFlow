import { users } from "../mock/users";
import { createRepository } from "./createRepository";

export const userRepository = createRepository(
  "taskflow_users",
  users
);