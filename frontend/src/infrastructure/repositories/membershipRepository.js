import { memberships } from "../mock/memberships";
import { createRepository } from "./createRepository";

export const membershipRepository = createRepository(
  "taskflow_memberships",
  memberships
);