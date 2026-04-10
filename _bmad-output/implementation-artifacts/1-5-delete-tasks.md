# Story 1.5: Delete Tasks

Status: done

## Story

As a user,
I want to remove tasks I no longer need,
so that my list stays clean and focused.

## Acceptance Criteria

1. On desktop, hovering over a task row reveals a delete icon on the right side
2. Clicking the delete icon removes the task from the list immediately
3. DELETE /api/todos/:id is called and returns `{ "success": true }`
4. If the DELETE request fails, the task is restored to the list
5. Return 404 with NOT_FOUND error if todo doesn't exist or doesn't belong to session

## Tasks / Subtasks

- [ ] Task 1: Add DELETE route to backend (AC: #3, #5)
- [ ] Task 2: Add deleteTodo to useTodos hook (AC: #2, #4)
- [ ] Task 3: Add delete button to TaskRow with hover reveal (AC: #1, #2)
- [ ] Task 4: Wire delete through TaskList and App

## Dev Notes

### References
- [Source: architecture.md#API Contract — DELETE /api/todos/:id]
- [Source: epics.md#Story 1.5: Delete tasks]

## Dev Agent Record

### Agent Model Used

Claude Opus 4.6 (1M context)

### Debug Log References

- Delete button uses `e.stopPropagation()` to prevent toggle firing when delete is clicked
- Delete restore logic finds correct insertion point by comparing createdAt dates to maintain order
- Tailwind `group` + `group-hover:opacity-100` pattern for hover-reveal delete button
- X icon via inline SVG (no icon library dependency)

### Completion Notes List

- Backend: DELETE /api/todos/:id with session-scoped findFirst + 404 for wrong session
- Frontend: deleteTodo in useTodos with optimistic removal + order-preserving restore on failure
- Frontend: TaskRow delete button with hover reveal (opacity-0 → group-hover:opacity-100), hover:bg-surface on row
- Frontend: Delete wired through TaskList and App
- All 38 tests pass (4 new: DELETE route tests, delete optimistic/restore, TaskRow delete click/hidden)
- Both projects compile clean

### Change Log

- 2026-04-10: Story 1.5 implementation — delete tasks with hover-reveal button

### File List

- backend/src/routes/todos.ts (modified — added DELETE handler)
- backend/src/routes/todos.test.ts (modified — added 3 DELETE tests)
- frontend/src/hooks/useTodos.ts (modified — added deleteTodo)
- frontend/src/hooks/useTodos.test.ts (modified — added 2 delete tests)
- frontend/src/components/TaskRow.tsx (modified — added onDelete prop, delete button with hover reveal, hover:bg-surface)
- frontend/src/components/TaskRow.test.tsx (modified — added 2 delete tests)
- frontend/src/components/TaskList.tsx (modified — added onDelete prop passing)
- frontend/src/App.tsx (modified — passes deleteTodo to TaskList)
