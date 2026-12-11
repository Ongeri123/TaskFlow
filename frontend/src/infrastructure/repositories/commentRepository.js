import { comments } from "../mock/comments";
import { createRepository } from "./createRepository";

export const commentRepository = createRepository(
  "taskflow_comments",
  comments
);