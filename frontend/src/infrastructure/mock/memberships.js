import {ROLES} from '../../shared/constants/roles';
export const memberships = [
  {
    id: 'm1',
    userId: 'u1',
    workspaceId: 'w1',
    role: ROLES.OWNER,
    createdAt: '2026-12-04T07:14:00Z',
  },
  {
    id: 'm2',
    userId: 'u2',
    workspaceId: 'w2',
    role: ROLES.OWNER,
    createdAt: '2026-12-04T07:14:00Z',
  },
  {
    id: 'm3',
    userId: 'u3',
    workspaceId: 'w3',
    role: ROLES.OWNER,
    createdAt: '2026-12-04T07:14:00Z',
  },
  {
    id: 'm4',  
    userId: 'u1',
    workspaceId: 'w2',
    role: ROLES.MEMBER,
    createdAt: '2026-12-04T07:14:00Z',
  },
  {
    id: 'm5',
    userId: 'u2',
    workspaceId: 'w1',
    role: ROLES.ADMIN,
    createdAt: '2026-12-04T07:14:00Z',
  },
  {
    id: 'm6',
    userId: 'u3',
    workspaceId: 'w1',
    role: ROLES.VIEWER,
    createdAt: '2026-12-04T07:14:00Z',
  },
];