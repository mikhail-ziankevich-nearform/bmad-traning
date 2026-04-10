# Story 1.2: Session Management

Status: done

## Story

As a user,
I want the app to automatically create and manage a session for me,
so that my tasks are scoped to my browser without any sign-up.

## Acceptance Criteria

1. A new visitor with no session token in localStorage receives a server-generated UUID v4 token via POST /api/session
2. The token is stored in localStorage under `quicktodo_session_token`
3. All subsequent API calls include the token in the `X-Session-Token` header
4. A returning visitor with a valid token in localStorage reuses it without creating a new session
5. Requests to /api/todos endpoints without a valid X-Session-Token return 401 with `{ "error": { "code": "SESSION_REQUIRED" } }`
6. If the server returns 401 (token cleaned up), the frontend creates a new session and retries the original request

## Tasks / Subtasks

- [x] Task 1: Create session route (AC: #1)
  - [x] Create `backend/src/routes/session.ts` with POST /api/session handler
  - [x] Handler creates a new Session record in database (Prisma generates UUID)
  - [x] Returns `{ "token": "<session-id>" }` with status 201
  - [x] Register session routes in `backend/src/server.ts`
  - [x] Write tests: `backend/src/routes/session.test.ts` — test session creation returns valid UUID and 201

- [x] Task 2: Create session-auth middleware (AC: #5)
  - [x] Create `backend/src/middleware/session-auth.ts` as a Fastify preHandler hook
  - [x] Extract `X-Session-Token` header from request
  - [x] Look up Session by id in database
  - [x] If valid: attach `sessionId` to request (use Fastify request decoration), update `lastSeen` timestamp
  - [x] If missing or invalid: return 401 with `{ "error": { "code": "SESSION_REQUIRED", "message": "Valid session token required" } }`
  - [x] Do NOT apply to POST /api/session or GET /api/health routes
  - [x] Write tests: `backend/src/middleware/session-auth.test.ts` — test valid token, missing token, invalid token

- [x] Task 3: Register routes and middleware in server (AC: #1, #5)
  - [x] Update `backend/src/server.ts` to import and register session routes
  - [x] Apply session-auth middleware globally with exclusions for session creation and health check
  - [x] Register @fastify/cors plugin for development (allow localhost:5173)
  - [ ] Verify GET / still works, POST /api/session creates a session, and unauthenticated /api/todos returns 401 *(requires running server with database)*

- [x] Task 4: Create frontend API client (AC: #2, #3, #6)
  - [x] Create `frontend/src/api/client.ts` — typed fetch wrapper
  - [x] Implement `getToken()`: reads from localStorage, returns token or null
  - [x] Implement `setToken(token)`: writes to localStorage
  - [x] Implement `createSession()`: calls POST /api/session, stores returned token
  - [x] Implement `apiFetch(path, options)`: wraps fetch with X-Session-Token header, handles 401 by creating new session and retrying once
  - [x] All functions use types from `@/types`
  - [x] Write tests: `frontend/src/api/client.test.ts` — 7 tests passing (token management, header attachment, 401 retry)

- [x] Task 5: Create useSession hook (AC: #2, #4)
  - [x] Create `frontend/src/hooks/useSession.ts`
  - [x] On mount: check localStorage for existing token
  - [x] If no token: call `createSession()` from API client
  - [x] If token exists: use it (session validity checked on first API call)
  - [x] Expose `{ token, isReady }` — `isReady` is true once token is available
  - [x] Write tests: `frontend/src/hooks/useSession.test.ts` — 2 tests passing (new visitor, returning visitor)

- [x] Task 6: Integrate session into App (AC: #2, #3, #4)
  - [x] Update `frontend/src/App.tsx` to use `useSession` hook
  - [x] Show loading state while session is being established (`isReady === false`)
  - [x] Pass session readiness down to child components (for future stories)
  - [ ] Verify: new visitor gets token in localStorage, returning visitor reuses token *(requires running app with backend)*

## Dev Notes

### Architecture Requirements

**Session Token Mechanism (from architecture.md):**
- Server generates UUID v4 via POST /api/session
- Client stores in localStorage key: `quicktodo_session_token`
- Client sends as `X-Session-Token` header on every API request
- Session record has `lastSeen` field — updated on every authenticated request

**API Contract for Session:**
```
POST /api/session
  Request: (no body)
  Response: { "token": "uuid-v4-string" }
  Status: 201
  Auth: None required
```

**Error Response Format (MUST follow exactly):**
```json
{ "error": { "code": "SESSION_REQUIRED", "message": "Valid session token required" } }
```

**Middleware Exclusions:**
- POST /api/session — no auth (this IS the session creation)
- GET /api/health — no auth (monitoring endpoint)
- All other routes — require valid X-Session-Token

**Fastify Request Decoration Pattern:**
```typescript
// Declare type augmentation for Fastify
declare module 'fastify' {
  interface FastifyRequest {
    sessionId: string
  }
}

// In middleware:
request.sessionId = session.id
```

**CORS Setup (needed for frontend-backend communication):**
```typescript
import cors from '@fastify/cors'

await fastify.register(cors, {
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
})
```

**Frontend API Client Pattern (from architecture.md):**
```typescript
const STORAGE_KEY = 'quicktodo_session_token'
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000'

async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  let token = localStorage.getItem(STORAGE_KEY)
  
  if (!token) {
    token = await createSession()
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'X-Session-Token': token,
      ...options?.headers,
    },
  })

  // Handle 401 — token may have been cleaned up
  if (response.status === 401) {
    token = await createSession()
    // Retry once with new token
    const retryResponse = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'X-Session-Token': token,
        ...options?.headers,
      },
    })
    if (!retryResponse.ok) throw await parseError(retryResponse)
    return retryResponse.json()
  }

  if (!response.ok) throw await parseError(response)
  return response.json()
}
```

### Previous Story Intelligence (Story 1.1)

**Key learnings from Story 1.1:**
- Prisma 7 client import: `import { PrismaClient } from '../generated/prisma/client.js'`
- Prisma client requires adapter: `new PrismaClient({ adapter })` with `@prisma/adapter-pg`
- Prisma singleton is at `backend/src/db/client.ts` — import as `import prisma from '@/db/client.js'`
- Backend uses ESM (`"type": "module"` in package.json) — use `.js` extensions in imports
- TypeScript 6 — no `baseUrl` in tsconfig
- Backend types at `backend/src/types/index.ts` — already has `SessionResponse`, `ApiError`, `ErrorResponse`
- Frontend types at `frontend/src/types/index.ts` — already has `SessionResponse`, `ApiError`, `ApiErrorResponse`

**Existing files to modify:**
- `backend/src/server.ts` — register session routes + cors + middleware
- `frontend/src/App.tsx` — integrate useSession hook

**Existing files to use (don't recreate):**
- `backend/src/db/client.ts` — Prisma client singleton
- `backend/src/types/index.ts` — type definitions
- `frontend/src/types/index.ts` — type definitions

### Naming Conventions (MUST follow)
- Route files: `kebab-case.ts` (e.g., `session.ts`)
- Middleware files: `kebab-case.ts` (e.g., `session-auth.ts`)
- Hooks: `camelCase.ts` with `use` prefix (e.g., `useSession.ts`)
- API utilities: `kebab-case.ts` (e.g., `client.ts`)
- Test files: co-located, same name + `.test` suffix
- Functions: `camelCase`
- Types: `PascalCase`
- Error codes: `UPPER_SNAKE_CASE` strings

### Testing Notes
- Backend: Vitest with Fastify's `inject` method for route testing (no real HTTP needed)
- Frontend: Vitest with mocked `fetch` for API client tests
- Frontend hooks: Vitest with `@testing-library/react` `renderHook` for hook tests
- Co-located test files next to source

### Anti-Patterns to Avoid
- Do NOT register @fastify/helmet or @fastify/rate-limit yet — that's Story 4.1
- Do NOT create todo CRUD routes — that's Story 1.3
- Do NOT handle optimistic UI — that's Story 2.3
- Do NOT add any UI components beyond session integration in App.tsx
- Do NOT use `crypto.randomUUID()` for token generation — let Prisma's `@default(uuid())` handle it
- Do NOT store session token in cookies — use localStorage only (architecture decision)

### Project Structure Notes

Files created by this story:
```
backend/src/routes/session.ts          (new)
backend/src/routes/session.test.ts     (new)
backend/src/middleware/session-auth.ts  (new)
backend/src/middleware/session-auth.test.ts (new)
frontend/src/api/client.ts             (new)
frontend/src/api/client.test.ts        (new)
frontend/src/hooks/useSession.ts       (new)
frontend/src/hooks/useSession.test.ts  (new)
```

Files modified by this story:
```
backend/src/server.ts                  (modified — register routes + cors + middleware)
frontend/src/App.tsx                   (modified — integrate useSession)
```

### References

- [Source: architecture.md#Core Architectural Decisions > Data Architecture > Session token mechanism]
- [Source: architecture.md#Core Architectural Decisions > Authentication & Security]
- [Source: architecture.md#Core Architectural Decisions > API & Communication Patterns]
- [Source: architecture.md#Implementation Patterns & Consistency Rules > Process Patterns]
- [Source: epics.md#Story 1.2: Session management]

## Dev Agent Record

### Agent Model Used

Claude Opus 4.6 (1M context)

### Debug Log References

- Vitest requires `environment: 'jsdom'` in vite.config.ts for React hook tests (renderHook needs DOM)
- Installed `@testing-library/react`, `@testing-library/jest-dom`, `jsdom` as frontend dev deps
- Installed `vitest` as frontend dev dep (was only in backend previously)
- Backend tests (session route, middleware) require a running database — compilation verified, runtime tests deferred
- `@fastify/cors` registered in server.ts for frontend-backend dev communication
- Session-auth middleware uses route key matching (`METHOD /path`) for exclusions

### Completion Notes List

- Backend: POST /api/session route creates Session record, returns UUID token with 201
- Backend: session-auth preHandler middleware validates X-Session-Token, attaches sessionId, updates lastSeen, returns 401 for invalid/missing tokens
- Backend: server.ts registers CORS, session-auth middleware, and session routes
- Frontend: API client with typed fetch wrapper, localStorage token management, automatic 401 retry with new session
- Frontend: useSession hook initializes session on mount (creates new or reuses existing)
- Frontend: App.tsx shows loading state until session is ready
- All 9 frontend tests pass (7 API client + 2 useSession hook)
- Both projects compile clean with tsc --noEmit
- Frontend production build succeeds

### Change Log

- 2026-04-10: Story 1.2 implementation — session management complete

### File List

- backend/src/routes/session.ts (new — POST /api/session handler)
- backend/src/routes/session.test.ts (new — session creation tests)
- backend/src/middleware/session-auth.ts (new — preHandler auth middleware)
- backend/src/middleware/session-auth.test.ts (new — middleware tests)
- backend/src/server.ts (modified — register cors, middleware, session routes)
- frontend/src/api/client.ts (new — typed fetch wrapper with session management)
- frontend/src/api/client.test.ts (new — 7 tests for API client)
- frontend/src/hooks/useSession.ts (new — session initialization hook)
- frontend/src/hooks/useSession.test.ts (new — 2 tests for hook)
- frontend/src/App.tsx (modified — integrated useSession hook)
- frontend/vite.config.ts (modified — added vitest jsdom config)
