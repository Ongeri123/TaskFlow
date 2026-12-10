import { TASK_STATUS } from '../../shared/constants/taskStatus';
import {TASK_PRIORITY} from '../../shared/constants/taskPriority';
export const tasks = [
    {
    id :'t1',
    projectId: 'p1',
    title: 'Create homepage layout',
    description: 'Build the responsive homepage structure.',
    status: TASK_STATUS.IN_PROGRESS,
    priority: TASK_PRIORITY.HIGH,
    assigneeId: 'u1',
    createdBy: 'u1',
    dueDate: '2026-12-10',
    createdAt: '2026-12-04T07:14:00Z',
    updatedAt: '2026-12-04T07:14:00Z',
  },
    {
    id :'t2',
    projectId: 'p2',
    title: 'Create authentication API',
    description:'Implement authentication endpoints for user login and registration.',
    status: TASK_STATUS.TODO,
    priority: TASK_PRIORITY.URGENT,
    assigneeId: 'u1',
    createdBy: 'u1',
    dueDate: '2026-12-10',
    createdAt: '2026-12-04T07:14:00Z',
    updatedAt: '2026-12-04T07:14:00Z',
  },
  {
    id :'t3',
    projectId: 'p3',
    title: 'Create button components',
    description: 'Design and implement reusable button components.',
    status: TASK_STATUS.IN_REVIEW,
    priority: TASK_PRIORITY.HIGH,
    assigneeId: 'u2',
    createdBy: 'u1',
    dueDate: '2026-11-10',
    createdAt: '2026-10-04T07:14:00Z',
    updatedAt: '2026-10-04T07:14:00Z',
  }
];