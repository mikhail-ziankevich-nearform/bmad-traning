# Story 1.6: Empty State

Status: done

## Story

As a user,
I want to see an inviting empty state when I have no tasks,
so that I feel encouraged to start using the app rather than confused.

## Acceptance Criteria

1. When user has no tasks, EmptyState component displays "What's on your mind today?" centered below the input
2. Input field has autofocus when empty state is shown
3. When user creates their first task, the empty state fades out and the task row appears
4. EmptyState replaces the inline placeholder text currently in TaskList

## Tasks / Subtasks

- [ ] Task 1: Build EmptyState component (AC: #1, #2)
- [ ] Task 2: Integrate EmptyState into TaskList replacing inline placeholder (AC: #1, #4)
- [ ] Task 3: Add fade transition when first task is added (AC: #3)

## Dev Notes

- EmptyState from UX spec: centered text-secondary text-small, 48px top padding
- Replace the inline empty `<div>` in TaskList with the dedicated component
- Fade transition: use CSS transition on opacity when todos go from 0 to 1
- Keep it simple — full animation polish is Epic 2

### References
- [Source: ux-design-specification.md#Component Strategy > EmptyState]
- [Source: epics.md#Story 1.6: Empty state]

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List
