import { membershipRepository } from "../repositories/membershipRepository";
import { projectRepository } from "../repositories/projectRepository";
import { ROLES } from "../../shared/constants/roles";

function getWorkspaceMembership(userId, workspaceId) {
  const membership = membershipRepository
    .getAll()
    .find((item) => item.userId === userId && item.workspaceId === workspaceId);

  if (!membership) {
    throw new Error("You do not have access to this workspace");
  }

  return membership;
}

function checkProjectPermission(membership, action) {
  const permissions = {
    create: [ROLES.OWNER, ROLES.ADMIN, ROLES.MEMBER],
    update: [ROLES.OWNER, ROLES.ADMIN, ROLES.MEMBER],
    delete: [ROLES.OWNER, ROLES.ADMIN],
  };
  if (!permissions[action]) {
    throw new Error(`Unknown project action: ${action}`);
  }
  if (!permissions[action].includes(membership.role)) {
    throw new Error(`Your role cannot ${action} projects`);
  }
}
export function getProjectsByWorkspace(workspaceId) {
  const projects = projectRepository.getAll();

  return projects.filter((project) => project.workspaceId === workspaceId);
}

export function getProjectById(projectId) {
  return projectRepository.getById(projectId);
}

export function createProject(projectData, userId) {
  const membership = getWorkspaceMembership(userId, projectData.workspaceId);

  checkProjectPermission(membership, "create");

  return projectRepository.create({
    ...projectData,
    createdBy: userId,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });
}

export function updateProject(projectId, updates, userId) {
  const project = projectRepository.getById(projectId);

  if (!project) {
    throw new Error("Project not found");
  }

  const membership = getWorkspaceMembership(userId, project.workspaceId);

  checkProjectPermission(membership, "update");

  const safeUpdates = { ...updates };

  delete safeUpdates.id;
  delete safeUpdates.workspaceId;
  delete safeUpdates.createdBy;
  delete safeUpdates.createdAt;

  return projectRepository.update(projectId, {
    ...safeUpdates,
    updatedAt: new Date().toISOString(),
  });
}

export function deleteProject(projectId, userId) {
  const project = projectRepository.getById(projectId);

  if (!project) {
    throw new Error("Project not found");
  }

  const membership = getWorkspaceMembership(userId, project.workspaceId);

  checkProjectPermission(membership, "delete");

  return projectRepository.remove(projectId);
}
