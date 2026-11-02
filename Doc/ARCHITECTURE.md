# TaskFlow
TaskFlow is a multi-workspace project management application that allows users to organize teams, manage projects, assign tasks and monitor progress.

## Functional requirements.
1. Authentication: register, log in and log out.
2. Workspaces: create and switch workspaces.
3. Members: View and manage workspace members.
4. Projects: create, update and archive projects.
5. Tasks:create: assign and update tasks.
6. Collaboration:Comment and view activity.
7. Notifications: Track important events
8. Analytics: Display project progress
9. Settings: Manage profile and preferences.

## Non-functional requirements.
1. Maintainability: Independent feature modules
2. Performance: Load features only when needed
3. Scalability: Add features without restructuring everything.
4. Reliability: Handle errors and corrupted stored data.
5. Usability: Consistent interface and navigation.
6. Testability: Independently test business logic.
7. Security: Never trust frontend permissions as actual authorization.

## TaskFlow - High level architecture design
### Frontend System 1.0.0

![System Diagram](assets/frontend-system.excalidraw.svg)

1. Presentation layer (React)<br>
This is everything the user sees<br>
Its resposibility is displaying information and collecting user interactions.
2. Application/ feature layer<br>
This contains the business functionality<br>
i.e creating tasks, assigning users.<br>
It knows where a task operation means, but it doesn't need to know where the task is physically stored.
3. State management layer<br>
This manages information currently needed by the application<br>
i.e which workspace is active, which user is signed in.
4. Data access layer<br>
Introduce a repository/ service boundary to avoid the react components from being rewritten
5. Persistence layer<br>
v1.0.0.0 - localStorage<br>
Allows to preserve data after a browser refresh or page reload.<br>
Later add APIs for persistence, i.e. database without changing the entire application

## Modular feature architecture
Each business capability has its own boundaries<br>
Each module to communicate through clearly defined interfaces, rather than depending on each other's internal implementation.

### TaskFlow Modules
1. Authentication : Login, registration, sessions and user identity.
2. Workspaces: Workspace creation, switching, membership and roles.
3. Projects: Project creation, configuration, ownership and archiving.
4. Tasks: Task creation, assignment, priorities, deadlines, status and comments.
5. Notifications: Unread notifications, activity and preferences.
6. Analytics: Progress, workload and productivity metrics.

### Dependency rule
Shared UI components should be reusable without depending on individual business features.<br> Avoid circular dependencies.
<br> i.e
Tasks can reference project IDs.<br>
Projects can expose project information.<br>
Analytics can consume project and task information.<br>
Tasks and projects should not import each other's UI component.<br>
This makes modules easier to test , maintain and eventually develop independently.

## Design Data model
### Core entites
An  entity is something important that the system needs to store.<br>
Entity          | attributes
----------------|------------------------------------
User           | id,name, email,avatar
Workspace      | id, name,ownerid
Membership      | id, workspaceId, userId, role
Project         | id, name, workspaceid, status
Task            | id, projectid, assigneeid, status, priority
Comment       | id, taskid, authorid, content

Membership - many to many relationship.

## State management architecture
### Local component state
Information that only one component needs.<br>
Using React's useState.

### Shared application state
Information needed across different parts of the application.<br>
Using context API and useReducer for suitable shared state.

### Persistent  domain data
Information that should survive page refreshes.<br>
Using localStorage for v1.0.0.0, later add APIs for persistence, i.e. database without changing the entire application.

## Data access & Persistence Architecture.
Separate application logic from data storage<br>
1. Use a service layer to handle business operations.
2. Use a repository layer to manage data access
3. Use localStorage for initial persistence.
4. Use moc/seed data for initial application testing <br>
Future: Replace localStorage adapter with a Flask API adapter without rewriting React components.
### Persistence rules 
1. Use unique IDs.
2. Validate stored data.
3. Handle corrupted JSON
4. use versioned storage keys.
5. Never store sensitive credentials in localStorage.

## Routing Architecture
Objective: Organize application navigation.
 Use react-router with two primary layout <br>
 1 AuthLayout - login and registration.<br>
 2 MainLayout - Dasgboard, sidebar and application pages<br>
 Dynamic routes use parameters such as : projectId to display different records using the same page component.

 ## Folder Architecture
 Objective: organize code into independent modules.
 ### Responsibilities:
 1. app/ - Application setup, routing and layouts.<br>
 2. features/ - Business functionality.<br>
 3. shared/ - reusable components and utilities.
 4. infrastructure/ - storage and technical implementations.
 5. store/ - shared application state.

 ## Failure Scenarios & ADR (Architrcture Decision Records)
 Objective: Design for failures, not just successful operations.
Scenario	      | Expected behavior
-----------------|------------------------------------
Empty localStorage	| Load seed data
Corrupted data	| Recover safely
Failed task creation	| Display error
Browser refresh	| Restore persisted data
Invalid project ID	| Show not-found page
Workspace switch	| Isolate workspace data
Insufficient permissions	| Prevent unauthorized operations

### ADR-001 decisions:
1. Feature-based architecture.
2. Hybrid state management.
3. Repository/service abstractions.
4. localStorage persistence.
5. React Router.
6. Separation of UI, business logic and infrastructure.

## MVP (Minimum Viable Product)

Initial features:
1. Login (simulated authentication).
2. Workspace selection.
3. Dashboard.
4. Project creation and management.
5. Task creation, editing and deletion.
6. Kanban board (Todo, In Progress, Done).
7. Local data persistence.
Later features: Notifications, analytics, comments and advanced permissions.
