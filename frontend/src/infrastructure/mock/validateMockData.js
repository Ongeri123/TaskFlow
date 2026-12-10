
import { users } from "./users";
import { workspaces } from "./workspaces";
import { memberships } from "./memberships";
import { projects } from "./projects";
import { tasks } from "./tasks";
import { comments } from "./comments";
import { ROLES } from "../../shared/constants/roles";
import { PROJECT_STATUS } from "../../shared/constants/projectStatus";
import { TASK_STATUS } from "../../shared/constants/taskStatus";
import { TASK_PRIORITY } from "../../shared/constants/taskPriority";

export function validateMockData() {
  const errors = [];

  // Helper: Check whether IDs are unique.
  function checkUnique(records, field, entity) {
    const seen = new Set();

    records.forEach((record) => {
      if (seen.has(record[field])) {
        errors.push(
          `${entity}: duplicate ${field} "${record[field]}"`
        );
      }

      seen.add(record[field]);
    });
  }

  // Helper: Check whether a referenced ID exists.
  function exists(records, field, id) {
    return records.some((record) => record[field] === id);
  }

  // 1. Check unique IDs and emails.
  checkUnique(users, "id", "User");
  checkUnique(users, "email", "User");
  checkUnique(workspaces, "id", "Workspace");
  checkUnique(memberships, "id", "Membership");
  checkUnique(projects, "id", "Project");
  checkUnique(tasks, "id", "Task");
  checkUnique(comments, "id", "Comment");

  // 2. Validate workspaces.
  workspaces.forEach((workspace) => {
    if (!exists(users, "id", workspace.ownerId)) {
      errors.push(
        `Workspace ${workspace.id}: owner does not exist`
      );
    }
  });

  // 3. Validate memberships.
  const membershipKeys = new Set();

  memberships.forEach((membership) => {
    if (!exists(users, "id", membership.userId)) {
      errors.push(
        `Membership ${membership.id}: user does not exist`
      );
    }

    if (!exists(workspaces, "id", membership.workspaceId)) {
      errors.push(
        `Membership ${membership.id}: workspace does not exist`
      );
    }

    if (!Object.values(ROLES).includes(membership.role)) {
      errors.push(
        `Membership ${membership.id}: invalid role`
      );
    }

    const key = `${membership.userId}:${membership.workspaceId}`;

    if (membershipKeys.has(key)) {
      errors.push(
        `Membership ${membership.id}: duplicate user-workspace membership`
      );
    }

    membershipKeys.add(key);
  });

  // 4. Verify workspace ownership.
  workspaces.forEach((workspace) => {
    const hasOwnerMembership = memberships.some(
      (membership) =>
        membership.workspaceId === workspace.id &&
        membership.userId === workspace.ownerId &&
        membership.role === ROLES.OWNER
    );

    if (!hasOwnerMembership) {
      errors.push(
        `Workspace ${workspace.id}: owner membership is missing`
      );
    }
  });

  // 5. Validate projects.
  projects.forEach((project) => {
    if (!exists(workspaces, "id", project.workspaceId)) {
      errors.push(
        `Project ${project.id}: workspace does not exist`
      );
    }

    if (!exists(users, "id", project.createdBy)) {
      errors.push(
        `Project ${project.id}: creator does not exist`
      );
    }

    if (!Object.values(PROJECT_STATUS).includes(project.status)) {
      errors.push(
        `Project ${project.id}: invalid status`
      );
    }
  });

  // 6. Validate tasks.
  tasks.forEach((task) => {
    if (!exists(projects, "id", task.projectId)) {
      errors.push(
        `Task ${task.id}: project does not exist`
      );
    }

    if (
      task.assigneeId !== null &&
      !exists(users, "id", task.assigneeId)
    ) {
      errors.push(
        `Task ${task.id}: assignee does not exist`
      );
    }

    if (!exists(users, "id", task.createdBy)) {
      errors.push(
        `Task ${task.id}: creator does not exist`
      );
    }

    if (!Object.values(TASK_STATUS).includes(task.status)) {
      errors.push(
        `Task ${task.id}: invalid status`
      );
    }

    if (!Object.values(TASK_PRIORITY).includes(task.priority)) {
      errors.push(
        `Task ${task.id}: invalid priority`
      );
    }
  });

  // 7. Validate comments.
  comments.forEach((comment) => {
    if (!exists(tasks, "id", comment.taskId)) {
      errors.push(
        `Comment ${comment.id}: task does not exist`
      );
    }

    if (!exists(users, "id", comment.authorId)) {
      errors.push(
        `Comment ${comment.id}: author does not exist`
      );
    }
  });

  return {
    isValid: errors.length === 0,
    errors,
  };
}
