# Story 1.4: Complete and Uncomplete Tasks

Status: done

## Story

As a user,
I want to tap/click a task to mark it done and see it move to the completed section,
so that I get visual satisfaction from checking things off.

## Acceptance Criteria

1. Clicking/tapping an active task row toggles it to completed — circle fills with completion color, text gets strikethrough + secondary color
2. The completed task moves to the completed section below active tasks
3. Clicking/tapping a completed task row toggles it back to active — circle empties, strikethrough removed
4. The reactivated task moves back to the active section
5. PATCH /api/todos/:id is called with `{ "completed": true/false }` and returns the updated todo
6. If the PATCH request fails, the UI reverts the toggle to the previous state

## Tasks / Subtasks

- [ ] Task 1: Add PATCH route to backend (AC: #5)
  - [ ] Add PATCH /api/todos/:id handler to `backend/src/routes/todos.ts`
  - [ ] Validate `:id` param exists and todo belongs to session
  - [ ] Accept `{ "completed": boolean }` body, update todo, return `{ "todo": {...} }`
  - [ ] Return 404 with `NOT_FOUND` error if todo doesn't exist or doesn't belong to session
  - [ ] Write tests: add PATCH tests to `backend/src/routes/todos.test.ts` — test toggle to complete, toggle to active, 404 for wrong session

- [ ] Task 2: Add toggleTodo to useTodos hook (AC: #1, #3, #6)
  - [ ] Add `toggleTodo(id: string)` function to `frontend/src/hooks/useTodos.ts`
  - [ ] Optimistically toggle `completed` in state
  - [ ] Call PATCH /api/todos/:id with new completed value
  - [ ] On failure: revert toggle, set error
  - [ ] Update useTodos return to include `toggleTodo`
  - [ ] Write tests: add toggle tests to `frontend/src/hooks/useTodos.test.ts` — test optimistic toggle, revert on failure

- [ ] Task 3: Add click handler to TaskRow (AC: #1, #2, #3, #4)
  - [ ] Update `frontend/src/components/TaskRow.tsx` to accept `onToggle: (id: string) => void` prop
  - [ ] Add onClick handler to the row div that calls `onToggle(todo.id)`
  - [ ] Add `cursor-pointer` class to the row
  - [ ] Existing visual states already handle active/completed display (circle fill, strikethrough — done in Story 1.3)
  - [ ] Write tests: add click handler test to `frontend/src/components/TaskRow.test.tsx`

- [ ] Task 4: Wire toggle through TaskList and App (AC: #1, #2, #3, #4)
  - [ ] Update `frontend/src/components/TaskList.tsx` to accept `onToggle` prop and pass to TaskRow
  - [ ] Update `frontend/src/App.tsx` to pass `toggleTodo` from useTodos to TaskList
  - [ ] Verify: click active task → moves to completed section, click completed task → moves back
  - [ ] Update TaskList tests to verify onToggle prop passing

## Dev Notes

### Architecture Requirements

**API Contract:**
```
PATCH /api/todos/:id
  Request: { "completed": boolean }
  Response: { "todo": { id, text, completed, createdAt } }
  Auth: Required (X-Session-Token)
  Errors: 404 NOT_FOUND if todo doesn't exist or wrong session
```

**Backend Route Pattern (add to existing todos.ts):**
```typescript
fastify.patch<{ Params: { id: string }; Body: { completed: boolean } }>(
  '/api/todos/:id',
  async (request, reply) => {
    const { id } = request.params
    const { completed } = request.body

    const todo = await prisma.todo.findFirst({
      where: { id, sessionId: request.sessionId },
    })

    if (!todo) {
      return reply.status(404).send({
        error: { code: 'NOT_FOUND', message: 'Task not found' },
      })
    }

    const updated = await prisma.todo.update({
      where: { id },
      data: { completed },
    })

    return reply.send({ todo: formatTodo(updated) })
  }
)
```

**CRITICAL: Use `findFirst` with sessionId filter, NOT `findUnique` alone.** This ensures a user can't toggle another session's todo by guessing the UUID.

**Frontend Toggle Pattern (add to useTodos):**
```typescript
const toggleTodo = useCallback(async (id: string) => {
  const todo = todos.find(t => t.id === id)
  if (!todo) return

  // Optimistic toggle
  setTodos(prev =>
    prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
  )

  try {
    await apiFetch<TodoResponse>(`/api/todos/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ completed: !todo.completed }),
    })
  } catch (err) {
    // Revert on failure
    setTodos(prev =>
      prev.map(t => t.id === id ? { ...t, completed: todo.completed } : t)
    )
    setError(err instanceof Error ? err.message : "That didn't work — try again?")
  }
}, [todos])
```

**Note on `todos` dependency in `toggleTodo`:** The callback captures the current `todos` state to find the todo and know its current `completed` value for revert. This is intentional — `useCallback` with `[todos]` means it re-creates when todos change.

### Previous Story Intelligence

**From Story 1.3:**
- `backend/src/routes/todos.ts` already has POST and GET handlers + `formatTodo` helper — add PATCH to the same file
- `frontend/src/hooks/useTodos.ts` has `addTodo` with optimistic pattern — follow same pattern for toggle
- `frontend/src/components/TaskRow.tsx` already renders active/completed visual states (circle fill + strikethrough) — just needs onClick
- `frontend/src/components/TaskList.tsx` already separates active/completed — toggle will naturally move tasks between sections when `completed` changes
- Tests use `@testing-library/react` with `fireEvent` for click events
- `jest-dom` matchers available via `test-setup.ts`

**From Story 1.3 code review:**
- `dotenv/config` is now imported in `server.ts` — env vars are loaded
- `useTodos(enabled)` flag prevents race condition — new code should respect this pattern

### Existing Files to Modify
```
backend/src/routes/todos.ts          (add PATCH handler)
backend/src/routes/todos.test.ts     (add PATCH tests)
frontend/src/hooks/useTodos.ts       (add toggleTodo)
frontend/src/hooks/useTodos.test.ts  (add toggle tests)
frontend/src/components/TaskRow.tsx   (add onToggle prop + click handler)
frontend/src/components/TaskRow.test.tsx (add click test)
frontend/src/components/TaskList.tsx  (add onToggle prop, pass to TaskRow)
frontend/src/components/TaskList.test.tsx (add onToggle passing test)
frontend/src/App.tsx                 (pass toggleTodo to TaskList)
```

### No New Files in This Story
All changes are modifications to existing files from Story 1.3.

### Anti-Patterns to Avoid
- Do NOT add delete functionality — that's Story 1.5
- Do NOT add completion animation (bounce/fade) — that's Story 2.1
- Do NOT add hover states or visual effects beyond cursor-pointer — that's Story 3.2
- Do NOT add swipe gesture — that's Story 3.2
- Do NOT use `findUnique` without sessionId check — security issue

### References

- [Source: architecture.md#Core Architectural Decisions > API & Communication Patterns]
- [Source: architecture.md#Implementation Patterns & Consistency Rules > Process Patterns > Error handling — frontend]
- [Source: ux-design-specification.md#Detailed Core Experience > Experience Mechanics > Task Completion]
- [Source: epics.md#Story 1.4: Complete and uncomplete tasks]

## Dev Agent Record

### Agent Model Used

Claude Opus 4.6 (1M context)

### Debug Log References

- No issues encountered — clean implementation across all 4 tasks
- `findFirst` with sessionId filter used for PATCH (security: prevents cross-session access)
- `toggleTodo` uses `[todos]` dependency in useCallback — intentional for revert logic

### Completion Notes List

- Backend: PATCH /api/todos/:id with session-scoped validation, 404 for wrong session/missing todo
- Frontend: toggleTodo in useTodos with optimistic toggle + revert on failure
- Frontend: TaskRow accepts onToggle prop, cursor-pointer on clickable rows
- Frontend: TaskList passes onToggle through to all TaskRow instances
- Frontend: App.tsx wires toggleTodo from useTodos to TaskList
- All 34 tests pass (4 new: PATCH toggle, PATCH revert, TaskRow click, TaskRow cursor)
- Both projects compile clean

### Change Log

- 2026-04-10: Story 1.4 implementation — complete/uncomplete tasks

### File List

- backend/src/routes/todos.ts (modified — added PATCH handler)
- backend/src/routes/todos.test.ts (modified — added 4 PATCH tests)
- frontend/src/hooks/useTodos.ts (modified — added toggleTodo)
- frontend/src/hooks/useTodos.test.ts (modified — added 2 toggle tests)
- frontend/src/components/TaskRow.tsx (modified — added onToggle prop + click handler)
- frontend/src/components/TaskRow.test.tsx (modified — added 2 click tests)
- frontend/src/components/TaskList.tsx (modified — added onToggle prop)
- frontend/src/App.tsx (modified — passes toggleTodo to TaskList)
