# Story 1.3: Create and View Tasks

Status: review

## Story

As a user,
I want to type a task and see it appear in my list instantly,
so that I can capture thoughts the moment they occur.

## Acceptance Criteria

1. User types text in input field and presses Enter → task appears at bottom of active list immediately
2. Input field clears and retains focus after submission for rapid multi-entry
3. POST /api/todos is called with `{ "text": "..." }` and returns the created todo with id, text, completed (false), createdAt
4. GET /api/todos returns all tasks for the session ordered by createdAt ascending
5. Task list displays active tasks above completed tasks (active section only for now — completion toggle is Story 1.4)
6. Each task shows task text and human-readable creation timestamp
7. Active tasks display with empty circle checkbox and primary text color (Paper Minimal design)
8. Basic empty state when no tasks exist (placeholder text, not the full EmptyState component — that's Story 1.6)

## Tasks / Subtasks

- [ ] Task 1: Create todo CRUD routes — backend (AC: #3, #4)
  - [ ] Create `backend/src/routes/todos.ts` with POST /api/todos and GET /api/todos handlers
  - [ ] POST handler: validate `text` field exists and is non-empty string, create Todo linked to `request.sessionId`, return `{ "todo": { id, text, completed, createdAt } }` with status 201
  - [ ] GET handler: query all todos where `sessionId === request.sessionId`, order by `createdAt` ascending, return `{ "todos": [...] }`
  - [ ] Register todo routes in `backend/src/server.ts`
  - [ ] Write tests: `backend/src/routes/todos.test.ts` — test create returns 201, list returns todos for session, empty list returns `[]`

- [ ] Task 2: Create useTodos hook (AC: #1, #2, #4, #5)
  - [ ] Create `frontend/src/hooks/useTodos.ts`
  - [ ] `fetchTodos()`: calls GET /api/todos via `apiFetch`, sets state
  - [ ] `addTodo(text)`: optimistically adds todo to state, calls POST /api/todos, replaces optimistic entry with server response on success
  - [ ] State: `todos: Todo[]`, `loading: boolean`, `error: string | null`
  - [ ] Fetch todos on mount via `useEffect`
  - [ ] Write tests: `frontend/src/hooks/useTodos.test.ts` — test fetch, add with optimistic update

- [ ] Task 3: Build TaskInput component (AC: #1, #2, #7)
  - [ ] Create `frontend/src/components/TaskInput.tsx`
  - [ ] Props: `onSubmit: (text: string) => void`
  - [ ] Persistent full-width underline input (bottom border 2px border color, no container)
  - [ ] Height 52px, padding 16px horizontal, placeholder "What's on your mind today?" in text-muted
  - [ ] Submit on Enter key press (if text is non-empty after trim)
  - [ ] Clear input and retain focus after submission
  - [ ] Focus ring in accent color on keyboard focus (`focus-visible`)
  - [ ] Autofocus on mount
  - [ ] Write tests: `frontend/src/components/TaskInput.test.tsx` — test render, submit on Enter, clear after submit, no submit on empty

- [ ] Task 4: Build TaskRow component (AC: #6, #7)
  - [ ] Create `frontend/src/components/TaskRow.tsx`
  - [ ] Props: `todo: Todo`
  - [ ] Full-width row with bottom border (1px border color), min-height 56px, padding 16px horizontal / 12px vertical
  - [ ] Left: 20px empty circle (border 2px text-muted, border-radius full)
  - [ ] Center: task text in text-body size, text-primary color
  - [ ] Right: human-readable timestamp in text-small, text-secondary color (e.g., "8:12 AM" for today, "Yesterday", or date)
  - [ ] No click handler yet — completion toggle is Story 1.4
  - [ ] Write tests: `frontend/src/components/TaskRow.test.tsx` — test renders text, timestamp, checkbox circle

- [ ] Task 5: Build TaskList component (AC: #5, #8)
  - [ ] Create `frontend/src/components/TaskList.tsx`
  - [ ] Props: `todos: Todo[]`
  - [ ] Separate active and completed todos (filter by `completed` boolean)
  - [ ] Render active todos first (oldest first — already sorted by API), then completed section if any completed exist
  - [ ] "COMPLETED" label between sections (text-tiny, uppercase, text-muted) — only shown if completed todos exist
  - [ ] When list is empty: show basic placeholder text "What's on your mind today?" in text-secondary (full EmptyState component is Story 1.6)
  - [ ] Uses `role="list"` with TaskRow items as `role="listitem"`
  - [ ] Write tests: `frontend/src/components/TaskList.test.tsx` — test active/completed separation, empty state, section label

- [ ] Task 6: Integrate into App (AC: #1, #2)
  - [ ] Update `frontend/src/App.tsx` to use `useTodos` hook
  - [ ] Render: centered title → TaskInput → TaskList
  - [ ] Wire TaskInput `onSubmit` to `useTodos.addTodo`
  - [ ] Show loading text while initial fetch is in progress
  - [ ] App layout: centered column max-w-[560px] with generous padding (Paper Minimal)
  - [ ] Verify full flow: type task → Enter → task appears in list

## Dev Notes

### Architecture Requirements

**API Contract (from architecture.md):**

| Method | Endpoint | Request Body | Response | Status |
|---|---|---|---|---|
| `POST` | `/api/todos` | `{ "text": "string" }` | `{ "todo": {...} }` | 201 |
| `GET` | `/api/todos` | — | `{ "todos": [...] }` | 200 |

**Todo Response Shape:**
```json
{
  "id": "uuid",
  "text": "Pick up prescription",
  "completed": false,
  "createdAt": "2026-04-10T08:12:00.000Z"
}
```

**Fastify Route Pattern (from Story 1.2):**
```typescript
import type { FastifyInstance } from 'fastify'
import prisma from '@/db/client.js'

export async function todoRoutes(fastify: FastifyInstance) {
  // request.sessionId is available from session-auth middleware
  fastify.post('/api/todos', async (request, reply) => {
    const { text } = request.body as { text: string }
    const todo = await prisma.todo.create({
      data: { text, sessionId: request.sessionId },
    })
    return reply.status(201).send({ todo: formatTodo(todo) })
  })
}
```

**Prisma Query Patterns:**
```typescript
// Create todo
await prisma.todo.create({
  data: { text, sessionId: request.sessionId },
})

// List todos for session
await prisma.todo.findMany({
  where: { sessionId: request.sessionId },
  orderBy: { createdAt: 'asc' },
})
```

**Todo Serialization — createdAt is a Date, API returns ISO string:**
```typescript
function formatTodo(todo: PrismaTodo): TodoResponse {
  return {
    id: todo.id,
    text: todo.text,
    completed: todo.completed,
    createdAt: todo.createdAt.toISOString(),
  }
}
```

### UX Design Requirements (Paper Minimal direction)

**TaskInput:**
- Full-width underline input: `border-b-2 border-border` (no top/left/right borders)
- Height: `h-[52px]`, padding: `px-md` (16px)
- Placeholder: "What's on your mind today?" in `text-text-muted`
- Focus: `focus-visible:border-accent focus-visible:outline-none`
- Background: transparent (inherits page background)
- Font: `text-body` (16px)

**TaskRow:**
- Full-width, bottom border: `border-b border-border`
- Min height: `min-h-[56px]`, padding: `px-md py-[12px]`
- Layout: flex row with `items-center gap-[12px]`
- Checkbox circle: `w-5 h-5 rounded-full border-2 border-text-muted` (empty for active)
- Text: `text-body text-text-primary flex-1`
- Timestamp: `text-small text-text-secondary`

**Timestamp Formatting:**
- Today: show time only ("8:12 AM")
- Yesterday: "Yesterday"
- This year: "Mar 15"
- Older: "Mar 15, 2025"

### Previous Story Intelligence

**From Story 1.2:**
- `backend/src/server.ts` registers routes via `fastify.register(routeFunction)` — add todoRoutes the same way
- `request.sessionId` is available in all authenticated routes (set by session-auth middleware)
- Frontend uses `apiFetch<T>(path, options)` from `@/api/client` — handles session tokens automatically
- Types already defined in `frontend/src/types/index.ts`: `Todo`, `TodoResponse`, `TodoListResponse`
- Vitest with jsdom + @testing-library/react configured in frontend
- @testing-library/react `renderHook` and `waitFor` available for hook tests

**From Story 1.1:**
- Prisma client at `backend/src/db/client.ts`: `import prisma from '@/db/client.js'`
- Generated Prisma types at `backend/src/generated/prisma/client.js`
- Backend ESM — use `.js` in imports
- Tailwind design tokens available: `bg-background`, `text-text-primary`, `border-border`, `text-text-muted`, etc.

### Naming Conventions
- Components: `PascalCase.tsx` — `TaskInput.tsx`, `TaskRow.tsx`, `TaskList.tsx`
- Hooks: `camelCase.ts` — `useTodos.ts`
- Routes: `kebab-case.ts` — `todos.ts`
- Tests: co-located `.test.tsx` / `.test.ts`
- Event handlers: `handle` prefix — `handleSubmit`, `handleKeyDown`

### Anti-Patterns to Avoid
- Do NOT add completion toggle click handler to TaskRow — that's Story 1.4
- Do NOT add delete functionality — that's Story 1.5
- Do NOT build the polished EmptyState component with fade animation — that's Story 1.6
- Do NOT add error handling UI (ErrorMessage component) — that's Story 2.3
- Do NOT add loading animation (LoadingState component) — that's Story 2.4
- Do NOT add hover states or delete icon on TaskRow — those are Story 1.5 / 3.2
- Do NOT add swipe gestures — that's Story 3.2
- Do NOT add ARIA roles beyond basic list structure — full accessibility is Story 3.4
- Keep optimistic UI simple: add to state → call API → update with server response. Full rollback pattern is Story 2.3.

### Files Created by This Story
```
backend/src/routes/todos.ts              (new)
backend/src/routes/todos.test.ts         (new)
frontend/src/components/TaskInput.tsx     (new)
frontend/src/components/TaskInput.test.tsx (new)
frontend/src/components/TaskRow.tsx       (new)
frontend/src/components/TaskRow.test.tsx  (new)
frontend/src/components/TaskList.tsx      (new)
frontend/src/components/TaskList.test.tsx (new)
frontend/src/hooks/useTodos.ts           (new)
frontend/src/hooks/useTodos.test.ts      (new)
```

### Files Modified by This Story
```
backend/src/server.ts                    (modified — register todo routes)
frontend/src/App.tsx                     (modified — integrate useTodos, render TaskInput + TaskList)
```

### References

- [Source: architecture.md#Core Architectural Decisions > API & Communication Patterns]
- [Source: architecture.md#Implementation Patterns & Consistency Rules > Process Patterns]
- [Source: ux-design-specification.md#Component Strategy > TaskInput]
- [Source: ux-design-specification.md#Component Strategy > TaskRow]
- [Source: ux-design-specification.md#Component Strategy > TaskList]
- [Source: ux-design-specification.md#Design Direction Decision > Implementation Approach]
- [Source: epics.md#Story 1.3: Create and view tasks]

## Dev Agent Record

### Agent Model Used

Claude Opus 4.6 (1M context)

### Debug Log References

- `@testing-library/jest-dom/vitest` required a setup file (`src/test-setup.ts`) for `toBeInTheDocument` matcher — added to `vite.config.ts` setupFiles
- Prisma Todo model's `createdAt` returns `Date` objects — need `toISOString()` serialization in route handler (`formatTodo` helper)
- TaskRow handles both active and completed visual states (circle fill + strikethrough) even though toggle is Story 1.4 — needed for TaskList rendering

### Completion Notes List

- Backend: POST /api/todos creates todo with text validation (empty/whitespace rejected with 400), returns 201
- Backend: GET /api/todos returns session-scoped todos ordered by createdAt ascending
- Backend: formatTodo helper serializes Prisma Date to ISO string
- Frontend: useTodos hook with optimistic add (creates temp ID, replaces on server response, removes on failure)
- Frontend: TaskInput component — underline input, 52px, Enter to submit, autofocus, clear after submit
- Frontend: TaskRow component — circle checkbox, task text, timestamp with smart formatting (today/yesterday/date)
- Frontend: TaskList component — active above completed, "Completed" section label, empty state placeholder
- Frontend: App.tsx integrates session + todos + input + list in Paper Minimal layout
- All 30 frontend tests pass (7 API + 2 session + 4 useTodos + 6 TaskInput + 5 TaskRow + 6 TaskList)
- Both projects compile clean, frontend builds successfully

### Change Log

- 2026-04-10: Story 1.3 implementation — create and view tasks complete

### File List

- backend/src/routes/todos.ts (new — POST + GET /api/todos)
- backend/src/routes/todos.test.ts (new — CRUD route tests)
- backend/src/server.ts (modified — register todoRoutes)
- frontend/src/components/TaskInput.tsx (new — underline input with Enter submit)
- frontend/src/components/TaskInput.test.tsx (new — 6 tests)
- frontend/src/components/TaskRow.tsx (new — task display with checkbox + timestamp)
- frontend/src/components/TaskRow.test.tsx (new — 5 tests)
- frontend/src/components/TaskList.tsx (new — active/completed sections)
- frontend/src/components/TaskList.test.tsx (new — 6 tests)
- frontend/src/hooks/useTodos.ts (new — fetch + optimistic add)
- frontend/src/hooks/useTodos.test.ts (new — 4 tests)
- frontend/src/App.tsx (modified — full task interface)
- frontend/src/test-setup.ts (new — jest-dom vitest matchers)
- frontend/vite.config.ts (modified — added setupFiles for tests)
