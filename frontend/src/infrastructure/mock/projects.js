import {PROJECT_STATUS} from '../../shared/constants/projectStatus';
export const projects = [
  {
    id: 'p1',
    name: 'Website Redesign',
    description: 'Description for Project 1',
    workspaceId: 'w1',
    status: PROJECT_STATUS.ACTIVE,
    createdBy: 'u1',
    createdAt: '2026-12-04T07:14:00Z',
    updatedAt: '2026-12-04T07:14:00Z',
  },
  {
    id: 'p2',
    name: 'API Development',
    description: 'Develop the backend API.',
    workspaceId: 'w1',
    status: PROJECT_STATUS.PLANNED,
    createdBy: 'u2',
    createdAt: '2026-12-04T07:14:00Z',
    updatedAt: '2026-12-04T07:14:00Z',
  },
  {
    id: 'p3',
    name: 'UI Design System',
    description: 'Create reusable UI components.',
    workspaceId: 'w2',
    status: PROJECT_STATUS.ACTIVE,
    createdBy: 'u2',
    createdAt: '2026-12-04T07:14:00Z',
    updatedAt: '2026-12-04T07:14:00Z',
  },
];