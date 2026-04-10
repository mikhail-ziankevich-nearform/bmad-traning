---
stepsCompleted:
  - 1
  - 2
  - 3
  - 4
status: 'complete'
completedAt: '2026-04-10'
inputDocuments:
  - "prd.md"
  - "architecture.md"
  - "ux-design-specification.md"
---

# QuickTodo - Epic Breakdown

## Overview

This document provides the complete epic and story breakdown for QuickTodo, decomposing the requirements from the PRD, UX Design, and Architecture into implementable stories.

## Requirements Inventory

### Functional Requirements

- FR1: User can create a new task by entering a short text description
- FR2: User can view all their tasks as a list upon opening the application
- FR3: User can mark an active task as complete
- FR4: User can mark a completed task as active (toggle completion)
- FR5: User can delete a task permanently
- FR6: User can distinguish between active and completed tasks visually
- FR7: User can see the creation timestamp for each task
- FR8: System generates a unique session token for new visitors with no existing token
- FR9: System persists the session token in browser storage across sessions
- FR10: System scopes all task data to the session token (users only see their own tasks)
- FR11: System generates a fresh token when browser storage has been cleared, starting a clean session
- FR12: System isolates sessions so that no data from one token is accessible to another
- FR13: System persists task data durably on the server across browser refreshes and sessions
- FR14: System enforces a maximum task count per session to prevent unbounded storage
- FR15: System enforces a maximum character length for task descriptions
- FR16: System cleans up abandoned session data after a defined inactivity threshold
- FR17: User sees a meaningful empty state when no tasks exist (inviting, not broken)
- FR18: User sees a loading state while task data is being retrieved
- FR19: User sees an error state with a recovery path when an operation fails
- FR20: User receives immediate visual feedback when creating, completing, or deleting a task
- FR21: User can understand and operate the interface without any guidance or documentation
- FR22: User can perform all four core operations on desktop viewports (1024px+)
- FR23: User can perform all four core operations on tablet viewports (768px–1023px)
- FR24: User can perform all four core operations on mobile viewports (<768px)
- FR25: System provides touch-friendly tap targets on mobile devices
- FR26: User can perform all operations using only a keyboard
- FR27: User can navigate the task list and all controls with screen reader software
- FR28: System provides visible focus indicators on all interactive elements
- FR29: System conveys task completion status through more than color alone (e.g., strikethrough, icon, text)
- FR30: System announces dynamic content changes to assistive technology (e.g., task added, task deleted)
- FR31: System rate-limits API requests per session token and/or IP address
- FR32: System validates and sanitizes all user input to prevent injection attacks
- FR33: System rejects task descriptions that exceed the maximum allowed length
- FR34: System exposes a health check endpoint reporting application and dependency status
- FR35: System runs as a containerized application via Docker Compose with no manual setup
- FR36: System supports configuration of environment-specific settings via environment variables

### Non-Functional Requirements

- NFR1: Page load (First Contentful Paint) completes in < 1.5s on a 3G connection
- NFR2: Time to Interactive is < 3s on a 3G connection
- NFR3: Task creation, completion toggling, and deletion produce visible UI feedback in < 200ms
- NFR4: API response time for all CRUD operations is < 500ms under normal conditions
- NFR5: The application supports at least 100 concurrent sessions without degradation
- NFR6: All user input is validated and sanitized server-side to prevent XSS and injection attacks
- NFR7: Session tokens are cryptographically random and unpredictable (minimum 128-bit entropy)
- NFR8: API endpoints reject requests without a valid session token (except health check)
- NFR9: Rate limiting enforces a maximum of 60 API requests per minute per session/IP
- NFR10: Task content is stored as plain text — no HTML or script execution in stored data
- NFR11: HTTP security headers are configured (Content-Security-Policy, X-Content-Type-Options, X-Frame-Options)
- NFR12: No sensitive data is logged (no task content in application logs)
- NFR13: Security review produces zero critical findings across OWASP Top 10 categories
- NFR14: Zero critical WCAG AA violations as measured by Lighthouse or axe-core automated audit
- NFR15: Color contrast ratios meet WCAG AA minimums (4.5:1 normal text, 3:1 large text)
- NFR16: All interactive elements are reachable and operable via keyboard alone
- NFR17: Focus order follows a logical reading sequence with no focus traps
- NFR18: Dynamic content updates are announced to screen readers via ARIA live regions
- NFR19: Touch targets on mobile are at least 44x44 CSS pixels
- NFR20: Application starts successfully and passes health checks within 30 seconds of docker-compose up
- NFR21: Application recovers gracefully from transient database connection failures (retry with backoff)
- NFR22: No user-facing operation produces an unhandled error — all failures show the error state UI

### Additional Requirements

- **Starter template**: Vite 8 + React 19 + TypeScript (frontend), Fastify 5 + TypeScript + Prisma 7 (backend) — Architecture specifies `npm create vite@latest frontend -- --template react-ts` as first implementation step
- **Database**: PostgreSQL 17 in Docker, Prisma ORM with Session + Todo models
- **API contract**: 6 REST endpoints (POST /api/session, GET /api/todos, POST /api/todos, PATCH /api/todos/:id, DELETE /api/todos/:id, GET /api/health)
- **Session mechanism**: Server-generated UUID v4 via POST /api/session, stored in localStorage, passed as X-Session-Token header
- **Data thresholds**: Max 100 todos/session, max 500 chars/task, 30-day inactive session cleanup
- **Security middleware**: @fastify/rate-limit, @fastify/helmet, @fastify/cors, session-auth middleware
- **Docker deployment**: Multi-stage Dockerfiles (Node build → Nginx for frontend, Node build → Node run for backend), non-root users, health checks
- **Environment variables**: DATABASE_URL, PORT, CORS_ORIGIN, RATE_LIMIT_MAX, SESSION_TTL_DAYS, VITE_API_URL
- **Testing**: Vitest for unit/integration, Playwright for E2E, co-located test files
- **Code conventions**: TypeScript strict, absolute imports via @/, PascalCase components, camelCase functions, co-located tests

### UX Design Requirements

- UX-DR1: Implement Tailwind CSS v4 custom design tokens — warm neutral color palette (#FAFAF8 background, #2D2B28 text, #5B8A7A accent, #7BA68E completion, #C4826A error), 8px spacing scale, system font stack
- UX-DR2: Build TaskInput component — persistent full-width underline input, 52px height, placeholder "What's on your mind today?", autofocus on load, Enter to submit, visible Add button on mobile, focus ring in accent color
- UX-DR3: Build TaskRow component — full-width tap target (min 56px), 20px circle checkbox, task text + timestamp, tap/click entire row to toggle completion, hover state on desktop (surface background + delete icon), swipe-to-delete on mobile
- UX-DR4: Build TaskList component — active tasks above completed, oldest first within each group, "COMPLETED" section label in text-muted, smooth reorder animation when tasks move between sections
- UX-DR5: Build EmptyState component — centered "What's on your mind today?" in text-secondary, fades out when first task is added
- UX-DR6: Build UndoToast component — fixed bottom, toast-bg background, "Task deleted. Undo" with completion-colored action link, 5-second auto-dismiss, slides up on appear
- UX-DR7: Build ErrorMessage component — inline below relevant element, error color text, conversational copy ("Couldn't save that — try again?"), retry link in accent color, 5-second auto-dismiss
- UX-DR8: Build LoadingState component — shown only if load exceeds 200ms threshold, gentle pulse animation in text-muted, no spinner
- UX-DR9: Implement completion animation — circle fills completion color with bounce/fade (250ms ease-in-out), text gains strikethrough + text-secondary color, task slides to completed section (300ms)
- UX-DR10: Implement optimistic UI pattern — all write operations update UI before server confirmation, revert on failure with error message
- UX-DR11: Implement responsive layout — mobile-first, input sticky at top on mobile, centered column (max 560px) on desktop, Tailwind breakpoints (sm/md/lg)
- UX-DR12: Implement accessibility — ARIA roles (checkbox, list, alert, status), keyboard navigation (Tab/Enter/Space/Delete/Escape), focus-visible rings, screen reader announcements via aria-live regions, prefers-reduced-motion support
- UX-DR13: Implement Paper Minimal design direction — underline-only input border, line-separated task rows, circle checkboxes, "Completed" text label divider, no container borders, centered app title

### FR Coverage Map

| FR | Epic | Description |
|---|---|---|
| FR1 | Epic 1 | Create task |
| FR2 | Epic 1 | View task list |
| FR3 | Epic 1 | Mark task complete |
| FR4 | Epic 1 | Toggle completion back to active |
| FR5 | Epic 1 | Delete task |
| FR6 | Epic 1 | Visual distinction active/completed |
| FR7 | Epic 1 | Creation timestamp visible |
| FR8 | Epic 1 | Generate session token |
| FR9 | Epic 1 | Persist token in browser |
| FR10 | Epic 1 | Scope data to token |
| FR11 | Epic 1 | Fresh token on storage clear |
| FR12 | Epic 1 | Session isolation |
| FR13 | Epic 1 | Durable server persistence |
| FR14 | Epic 2 | Max task count per session |
| FR15 | Epic 2 | Max character length |
| FR16 | Epic 4 | Abandoned session cleanup |
| FR17 | Epic 1 | Empty state |
| FR18 | Epic 2 | Loading state |
| FR19 | Epic 2 | Error state with recovery |
| FR20 | Epic 1 | Immediate visual feedback |
| FR21 | Epic 1 | Interface understandable without guidance |
| FR22 | Epic 3 | Desktop viewport operations |
| FR23 | Epic 3 | Tablet viewport operations |
| FR24 | Epic 3 | Mobile viewport operations |
| FR25 | Epic 3 | Touch-friendly tap targets |
| FR26 | Epic 3 | Keyboard-only operations |
| FR27 | Epic 3 | Screen reader navigation |
| FR28 | Epic 3 | Visible focus indicators |
| FR29 | Epic 3 | Completion status beyond color |
| FR30 | Epic 3 | Dynamic content announced to AT |
| FR31 | Epic 4 | Rate limiting |
| FR32 | Epic 4 | Input validation/sanitization |
| FR33 | Epic 4 | Reject oversized descriptions |
| FR34 | Epic 5 | Health check endpoint |
| FR35 | Epic 5 | Docker Compose deployment |
| FR36 | Epic 5 | Environment variable configuration |

## Epic List

### Epic 1: User can capture and manage tasks
After this epic, a user can open QuickTodo, create tasks, view their list, complete tasks, and delete tasks. The complete core loop works end-to-end with the Paper Minimal design.
**FRs covered:** FR1-13, FR17, FR20-21
**UX-DRs covered:** UX-DR1, UX-DR2, UX-DR3, UX-DR4, UX-DR5, UX-DR10 (basic), UX-DR13

### Epic 2: App feels polished and satisfying
After this epic, the app has completion animations, undo on delete, graceful error handling, loading states, and data guardrails. It crosses from "works" to "feels like a finished product."
**FRs covered:** FR14, FR15, FR18, FR19
**UX-DRs covered:** UX-DR6, UX-DR7, UX-DR8, UX-DR9, UX-DR10 (full)

### Epic 3: App works on every device and for every user
After this epic, the app is fully responsive (mobile/tablet/desktop), touch-optimized, and WCAG AA accessible (keyboard, screen reader, ARIA, focus management, reduced motion).
**FRs covered:** FR22-30
**UX-DRs covered:** UX-DR11, UX-DR12
**NFRs addressed:** NFR14-19

### Epic 4: App is secure and production-hardened
After this epic, the API is protected against abuse (rate limiting, validation, security headers), inactive sessions are cleaned up, and CORS is properly configured.
**FRs covered:** FR16, FR31-33
**NFRs addressed:** NFR6-13

### Epic 5: App is containerized, tested, and deployable
After this epic, the app runs via docker-compose up, has health checks, comprehensive test suites (unit/integration + E2E), environment configuration, and documentation.
**FRs covered:** FR34-36
**NFRs addressed:** NFR1-5, NFR20-22

## Epic 1: User can capture and manage tasks

After this epic, a user can open QuickTodo, create tasks, view their list, complete tasks, and delete tasks. The complete core loop works end-to-end with the Paper Minimal design.

### Story 1.1: Set up project foundation

As a developer,
I want a fully scaffolded monorepo with frontend, backend, database, and design tokens configured,
So that all subsequent stories have a working development environment.

**Acceptance Criteria:**

**Given** a fresh project directory
**When** the developer runs the scaffold commands
**Then** the frontend starts with Vite dev server on port 5173 showing a basic React page
**And** the backend starts with Fastify on port 3000 returning "hello" on GET /
**And** PostgreSQL is running in Docker on port 5432
**And** Prisma schema contains Session and Todo models and migrations run successfully
**And** Tailwind CSS v4 is configured with custom design tokens (warm neutral palette, spacing scale, system fonts)
**And** TypeScript strict mode is enabled in both frontend and backend
**And** absolute imports via `@/` are configured in both projects

### Story 1.2: Session management

As a user,
I want the app to automatically create and manage a session for me,
So that my tasks are scoped to my browser without any sign-up.

**Acceptance Criteria:**

**Given** a new visitor with no session token in localStorage
**When** the app loads
**Then** the frontend calls POST /api/session and receives a UUID v4 token
**And** the token is stored in localStorage under `quicktodo_session_token`
**And** all subsequent API calls include the token in the `X-Session-Token` header

**Given** a returning visitor with a valid token in localStorage
**When** the app loads
**Then** the frontend sends the existing token without creating a new session

**Given** a request to any /api/todos endpoint without a valid X-Session-Token
**When** the server processes the request
**Then** it returns 401 with `{ "error": { "code": "SESSION_REQUIRED", "message": "..." } }`

**Given** a token that no longer exists in the database (cleaned up)
**When** the frontend receives a 401 response
**Then** it creates a new session automatically and retries the request

### Story 1.3: Create and view tasks

As a user,
I want to type a task and see it appear in my list instantly,
So that I can capture thoughts the moment they occur.

**Acceptance Criteria:**

**Given** the app is loaded with a valid session
**When** the user types "Pick up prescription" in the input field and presses Enter
**Then** the task appears at the bottom of the active task list immediately (optimistic UI)
**And** the input field clears and retains focus for the next entry
**And** POST /api/todos is called with `{ "text": "Pick up prescription" }`
**And** the response contains the created todo with id, text, completed (false), and createdAt

**Given** the app loads with existing tasks in the database
**When** GET /api/todos is called
**Then** all tasks for the session are returned ordered by createdAt ascending
**And** the task list displays with active tasks above completed tasks

**Given** each task in the list
**When** it is rendered
**Then** it shows the task text and a human-readable creation timestamp
**And** active tasks display with an empty circle checkbox and primary text color
**And** the Paper Minimal design is applied (underline input, line-separated rows, centered title)

### Story 1.4: Complete and uncomplete tasks

As a user,
I want to tap/click a task to mark it done and see it move to the completed section,
So that I get visual satisfaction from checking things off.

**Acceptance Criteria:**

**Given** an active task in the list
**When** the user clicks/taps the task row
**Then** the task's circle fills with the completion color (#7BA68E)
**And** the task text gains a strikethrough and secondary text color
**And** the task moves to the completed section below active tasks
**And** PATCH /api/todos/:id is called with `{ "completed": true }`

**Given** a completed task in the list
**When** the user clicks/taps the task row
**Then** the completion is reversed (empty circle, primary text, no strikethrough)
**And** the task moves back to the active section
**And** PATCH /api/todos/:id is called with `{ "completed": false }`

**Given** a PATCH request fails
**When** the server returns an error
**Then** the UI reverts the toggle to the previous state

### Story 1.5: Delete tasks

As a user,
I want to remove tasks I no longer need,
So that my list stays clean and focused.

**Acceptance Criteria:**

**Given** a task in the list on desktop
**When** the user hovers over the task row
**Then** a delete icon appears on the right side of the row

**Given** the delete icon is visible
**When** the user clicks the delete icon
**Then** the task row is removed from the list immediately
**And** DELETE /api/todos/:id is called

**Given** the task is successfully deleted
**When** the server confirms
**Then** no additional UI change occurs (already removed optimistically)

### Story 1.6: Empty state

As a user,
I want to see an inviting empty state when I have no tasks,
So that I feel encouraged to start using the app rather than confused.

**Acceptance Criteria:**

**Given** the user has no tasks (new session or all deleted)
**When** the task list area is empty
**Then** the EmptyState component displays "What's on your mind today?" centered below the input
**And** the input field has autofocus

**Given** the empty state is visible
**When** the user creates their first task
**Then** the empty state fades out and the task row appears

## Epic 2: App feels polished and satisfying

After this epic, the app has completion animations, undo on delete, graceful error handling, loading states, and data guardrails. It crosses from "works" to "feels like a finished product."

### Story 2.1: Completion animation

As a user,
I want a satisfying visual animation when I complete a task,
So that checking things off feels rewarding.

**Acceptance Criteria:**

**Given** the user toggles a task to completed
**When** the completion state changes
**Then** the circle checkbox fills with a bounce/fade animation (250ms ease-in-out)
**And** the text gains strikethrough with a smooth transition
**And** the task slides to the completed section with a 300ms ease-in-out animation

**Given** the user has `prefers-reduced-motion: reduce` enabled
**When** any animation would play
**Then** the state changes instantly with no animation

### Story 2.2: Undo toast for deletion

As a user,
I want a brief chance to undo a deletion,
So that I can recover from accidental deletes without anxiety.

**Acceptance Criteria:**

**Given** a task has been deleted
**When** the deletion occurs
**Then** an UndoToast slides up from the bottom of the screen
**And** it shows "Task deleted. Undo" with an actionable "Undo" link in completion color
**And** the toast auto-dismisses after 5 seconds

**Given** the undo toast is visible
**When** the user clicks/taps "Undo"
**Then** the deleted task is restored to its previous position in the list
**And** the toast dismisses immediately

**Given** the user deletes multiple tasks rapidly
**When** a new deletion occurs while a toast is visible
**Then** the newest toast replaces the previous one

### Story 2.3: Error handling and optimistic UI

As a user,
I want clear, calm feedback when something goes wrong,
So that I can recover without confusion or anxiety.

**Acceptance Criteria:**

**Given** a task creation fails (POST returns error)
**When** the optimistic task was already shown
**Then** an inline ErrorMessage appears below the input: "Couldn't save that — try again?"
**And** a "try again" retry link is available in accent color
**And** the error auto-dismisses after 5 seconds

**Given** a completion toggle fails (PATCH returns error)
**When** the UI was already updated optimistically
**Then** the toggle reverts to the previous state
**And** an inline error message appears briefly

**Given** a deletion fails (DELETE returns error)
**When** the task was already removed optimistically
**Then** the task is restored to the list
**And** an inline error message appears briefly

**Given** any error message is visible
**When** the user performs another action
**Then** the previous error message dismisses

### Story 2.4: Loading state and data guardrails

As a user,
I want the app to handle slow connections gracefully and prevent me from exceeding limits,
So that the experience stays smooth under all conditions.

**Acceptance Criteria:**

**Given** the initial data fetch takes longer than 200ms
**When** the loading threshold is exceeded
**Then** a gentle pulse animation appears in the task list area (no spinner)
**And** the pulse fades out when tasks load

**Given** the data fetch completes in under 200ms
**When** the page loads
**Then** no loading indicator is shown

**Given** a session has 100 tasks
**When** the user tries to create another task
**Then** the server returns 409 with code `TASK_LIMIT`
**And** the frontend shows an error message about the task limit

**Given** a user types a task description
**When** the description exceeds 500 characters
**Then** the server returns 400 with code `VALIDATION_ERROR`
**And** the frontend shows an error about the character limit

## Epic 3: App works on every device and for every user

After this epic, the app is fully responsive (mobile/tablet/desktop), touch-optimized, and WCAG AA accessible.

### Story 3.1: Responsive layout

As a user,
I want the app to look great on my phone, tablet, or desktop,
So that I can use it on whatever device is in my hand.

**Acceptance Criteria:**

**Given** a mobile viewport (<768px)
**When** the page renders
**Then** the content is full-width with 16px horizontal margins
**And** the input field is sticky at the top of the viewport
**And** the "Add" button is visible next to the input

**Given** a tablet viewport (768px–1023px)
**When** the page renders
**Then** the content is centered with max-width 600px and 24px margins

**Given** a desktop viewport (1024px+)
**When** the page renders
**Then** the content is centered with max-width 560px
**And** generous whitespace surrounds the content column
**And** the input scrolls with content (not sticky)

### Story 3.2: Touch interactions

As a mobile user,
I want touch-optimized interactions,
So that the app feels native on my phone.

**Acceptance Criteria:**

**Given** a task row on a mobile device
**When** the user swipes the row left
**Then** the row reveals a delete action and the task is deleted
**And** the undo toast appears

**Given** any interactive element on mobile
**When** it renders
**Then** its tap target is at least 44x44 CSS pixels

**Given** a desktop viewport
**When** hover states are available
**Then** the delete icon appears on task row hover
**And** the task row gets a subtle surface background on hover

### Story 3.3: Keyboard accessibility

As a keyboard user,
I want to perform all operations without a mouse,
So that I can use the app with keyboard alone.

**Acceptance Criteria:**

**Given** the page has loaded
**When** the user presses Tab
**Then** focus moves through: input field → task rows → delete actions → undo toast (if visible)
**And** focus order follows logical reading sequence

**Given** a task row has focus
**When** the user presses Enter or Space
**Then** the task's completion state toggles

**Given** a task row has focus
**When** the user presses Delete
**Then** the task is deleted and focus moves to the next row (or input if list is empty)

**Given** the input field has focus
**When** the user presses Escape
**Then** the input text clears

### Story 3.4: Screen reader and ARIA support

As a screen reader user,
I want the app to announce changes and provide proper navigation,
So that I can use the app without seeing the screen.

**Acceptance Criteria:**

**Given** the task list renders
**When** a screen reader navigates
**Then** task rows have `role="checkbox"` with `aria-checked` reflecting completion state
**And** each row has `aria-label` with "[task text] - complete/incomplete"
**And** the list uses `role="list"` with items as `role="listitem"`

**Given** a task is created
**When** it appears in the list
**Then** a screen reader announces "[task text] added to list" via `aria-live` region

**Given** a task is deleted
**When** the undo toast appears
**Then** a screen reader announces "Task deleted. Undo available."

**Given** an error occurs
**When** the error message appears
**Then** it is announced immediately via `aria-live="assertive"`

### Story 3.5: Visual accessibility and reduced motion

As a user with visual or cognitive needs,
I want sufficient contrast, clear focus indicators, and motion control,
So that the app is comfortable and usable for me.

**Acceptance Criteria:**

**Given** any text in the interface
**When** contrast is measured against its background
**Then** it meets WCAG AA minimums (4.5:1 normal text, 3:1 large text)

**Given** any interactive element receives keyboard focus
**When** focus-visible is triggered
**Then** a 2px accent-colored focus ring is visible

**Given** task completion status
**When** it is communicated visually
**Then** it uses strikethrough + secondary text color + filled checkbox (not color alone)

**Given** the user has `prefers-reduced-motion: reduce` enabled
**When** any animation would play
**Then** all transitions are instant (0ms duration)

**Given** the full page
**When** audited with axe-core or Lighthouse
**Then** zero critical WCAG AA violations are reported

## Epic 4: App is secure and production-hardened

After this epic, the API is protected against abuse (rate limiting, validation, security headers), inactive sessions are cleaned up, and CORS is properly configured.

### Story 4.1: Rate limiting and security headers

As the system,
I want to protect the API against abuse and configure security headers,
So that the app is resilient against common attacks.

**Acceptance Criteria:**

**Given** any client making API requests
**When** they exceed 60 requests per minute
**Then** the server returns 429 with code `RATE_LIMITED`

**Given** any API response
**When** headers are inspected
**Then** Content-Security-Policy, X-Content-Type-Options, X-Frame-Options, and Referrer-Policy are set via @fastify/helmet

**Given** the CORS configuration
**When** a request comes from a non-allowed origin
**Then** it is rejected
**And** only the configured CORS_ORIGIN is allowed

### Story 4.2: Input validation and sanitization

As the system,
I want all user input validated and sanitized server-side,
So that no injection attacks or malformed data can enter the system.

**Acceptance Criteria:**

**Given** a POST /api/todos request
**When** the body is missing the `text` field
**Then** the server returns 400 with code `VALIDATION_ERROR`

**Given** a POST /api/todos request with text exceeding 500 characters
**When** the request is processed
**Then** the server returns 400 with code `VALIDATION_ERROR`

**Given** any task text containing HTML or script tags
**When** it is stored and retrieved
**Then** it is stored as plain text and rendered as plain text (no HTML execution)

**Given** Fastify JSON schema validation
**When** any request body doesn't match the expected schema
**Then** it is rejected before reaching the route handler

### Story 4.3: Session cleanup

As the system,
I want to clean up abandoned sessions and their data,
So that storage doesn't grow unboundedly.

**Acceptance Criteria:**

**Given** any API request with a valid session token
**When** the request is processed
**Then** the session's `lastSeen` timestamp is updated

**Given** sessions that haven't been accessed for 30+ days
**When** the cleanup mechanism runs
**Then** those sessions and all their todos are deleted (cascade)

**Given** a client whose session was cleaned up
**When** they make a request with their old token
**Then** they receive a 401 and the frontend creates a new session

## Epic 5: App is containerized, tested, and deployable

After this epic, the app runs via docker-compose up, has health checks, comprehensive test suites (unit/integration + E2E), environment configuration, and documentation.

### Story 5.1: Docker multi-stage builds

As a deployer,
I want the app containerized with optimized Docker images,
So that deployment is a single command with no manual setup.

**Acceptance Criteria:**

**Given** the frontend Dockerfile
**When** built
**Then** it uses a multi-stage build (Node for building, Nginx for serving)
**And** the final image runs as a non-root user
**And** static files are served by Nginx

**Given** the backend Dockerfile
**When** built
**Then** it uses a multi-stage build (Node for building, Node for running)
**And** the final image runs as a non-root user
**And** only production dependencies are included

**Given** docker-compose.yml
**When** `docker-compose up --build` is run
**Then** all three services (frontend, backend, db) start successfully
**And** the frontend is accessible on port 80
**And** the backend is accessible on port 3000

### Story 5.2: Health checks and environment configuration

As a deployer,
I want health check endpoints and configurable environment settings,
So that I can monitor the app and configure it for different environments.

**Acceptance Criteria:**

**Given** the backend is running with database connected
**When** GET /api/health is called
**Then** it returns `{ "status": "ok", "db": "ok" }` with status 200

**Given** the database is unreachable
**When** GET /api/health is called
**Then** it returns `{ "status": "degraded", "db": "error" }` with status 503

**Given** Docker health checks are configured
**When** containers are running
**Then** health status is reported every 30 seconds

**Given** a .env.example file exists
**When** a new developer clones the project
**Then** they can copy it to .env and configure DATABASE_URL, PORT, CORS_ORIGIN, RATE_LIMIT_MAX, SESSION_TTL_DAYS, and VITE_API_URL

### Story 5.3: Unit and integration tests

As a developer,
I want comprehensive unit and integration tests,
So that code changes can be validated automatically.

**Acceptance Criteria:**

**Given** the backend test suite
**When** Vitest runs
**Then** all CRUD route handlers are tested (create, read, toggle, delete)
**And** session-auth middleware is tested (valid token, missing token, invalid token)
**And** error-handler middleware is tested
**And** health check endpoint is tested

**Given** the frontend test suite
**When** Vitest runs
**Then** all 7 components are tested (TaskInput, TaskRow, TaskList, EmptyState, UndoToast, ErrorMessage, LoadingState)
**And** the API client is tested (success, error, session creation)
**And** useTodos and useSession hooks are tested

**Given** the full test suite
**When** coverage is measured
**Then** meaningful code coverage is ≥ 70%

### Story 5.4: End-to-end tests

As a QA engineer,
I want E2E tests covering all core user journeys,
So that the complete user experience is validated.

**Acceptance Criteria:**

**Given** Playwright is configured
**When** E2E tests run against the running application
**Then** at least 5 tests pass covering:
1. Create a todo (type + Enter, verify it appears)
2. Complete a todo (click row, verify strikethrough + section move)
3. Delete a todo (trigger delete, verify removal + undo toast)
4. Empty state (verify display on fresh session)
5. Error handling (simulate API failure, verify error message + recovery)

**Given** accessibility testing is included
**When** axe-core runs on each page state
**Then** zero critical WCAG AA violations are reported

### Story 5.5: Documentation and project README

As a developer or reviewer,
I want clear setup instructions and project documentation,
So that anyone can run and understand the project.

**Acceptance Criteria:**

**Given** the README.md file
**When** a new developer reads it
**Then** they can run the app with the documented commands
**And** the README includes: project overview, prerequisites, setup instructions, development workflow, testing commands, Docker deployment, and project structure

**Given** the AI integration log
**When** the project is reviewed
**Then** an AI integration log template exists documenting agent usage, MCP servers, test generation, and limitations
