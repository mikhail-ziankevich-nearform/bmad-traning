---
stepsCompleted:
  - 1
  - 2
  - 3
  - 4
  - 5
  - 6
  - 7
  - 8
lastStep: 8
status: 'complete'
completedAt: '2026-04-10'
inputDocuments:
  - "prd.md"
  - "ux-design-specification.md"
  - "product-brief-bmad.md"
  - "product-brief-bmad-distillate.md"
  - "implementation-readiness-report-2026-04-10.md"
workflowType: 'architecture'
project_name: 'QuickTodo'
user_name: 'Mikhail'
date: '2026-04-10'
---

# Architecture Decision Document

_This document builds collaboratively through step-by-step discovery. Sections are appended as we work through each architectural decision together._

## Project Context Analysis

### Requirements Overview

**Functional Requirements:**
36 FRs across 8 capability areas. Single-resource CRUD application with session-scoped data access:

- **Core data operations** (FR1-7): Create, read, update (completion toggle), delete on a single `todo` entity. Data model: text description + boolean completion + creation timestamp.
- **Session identity** (FR8-12): Anonymous token-based identity. Token stored in browser, sent with every API request. All data scoped to token. Session isolation is a hard security requirement.
- **Data lifecycle** (FR13-16): Server-side durable persistence, max task count per session, max character length, TTL-based cleanup of abandoned sessions.
- **Abuse prevention** (FR31-33): Rate limiting per token/IP, input validation, content size limits.
- **Deployment** (FR34-36): Docker Compose with health checks, environment variable configuration, multi-stage builds, non-root users.

**Non-Functional Requirements:**
22 NFRs shaping the architecture:

- **Performance** — FCP < 1.5s, API < 500ms, 100 concurrent sessions. Single-server deployment sufficient.
- **Security** — Server-side validation, 128-bit random tokens, rate limiting (60 req/min), HTTP security headers, no sensitive logging.
- **Accessibility** — WCAG AA. Frontend concern only.
- **Reliability** — Health checks, DB retry with backoff, no unhandled errors.

**UX Architectural Implications:**
- Optimistic UI for all write operations (frontend rollback logic needed)
- Swipe gestures on mobile (JS gesture library)
- Single-screen SPA — no routing needed
- Tailwind CSS — PostCSS in build pipeline

### Scale & Complexity

- **Primary domain:** Full-stack web application (SPA + REST API)
- **Complexity level:** Low — single resource, no auth, no integrations, no real-time
- **Estimated architectural components:** 4 (frontend SPA, backend API, database, Docker networking)
- **Data volume:** Small — dozens to low hundreds of tasks per session
- **Concurrency:** 100 sessions target — single server process

### Technical Constraints & Dependencies

- **Docker Compose** — Required deployment method
- **No auth system** — Session tokens replace authentication
- **Browser storage fragility** — Safari ITP can evict tokens after 7 days
- **Solo developer** — Favor simplicity and familiar tooling
- **Training deliverable** — Clean architecture over production-scale architecture

### Cross-Cutting Concerns

| Concern | Impact |
|---|---|
| Session token management | Every API endpoint — middleware |
| Rate limiting | Every write endpoint — middleware |
| Input validation/sanitization | Every write endpoint — middleware + model |
| Error handling | Frontend (optimistic UI rollback) + backend (consistent error format) |
| Health checking | Backend + database connectivity |
| Data cleanup (abandoned sessions) | Background process or lazy cleanup |
| Security headers | Global middleware |
| CORS | Frontend/backend on different ports in development |

## Starter Template Evaluation

### Primary Technology Domain

Full-stack web application: React SPA (frontend) + Fastify REST API (backend) + PostgreSQL (database), deployed via Docker Compose.

### Current Versions (Verified April 2026)

| Technology | Version | Notes |
|---|---|---|
| Vite | 8.0.7 | Rolldown bundler, dramatically faster builds |
| React | 19.x | Stable, Vite 8 template support |
| Tailwind CSS | 4.2.2 | Zero-config, `@tailwindcss/vite` plugin |
| Fastify | 5.8.4 | TypeScript-native, actively maintained |
| Prisma | 7.x | Pure TypeScript (no Rust engine), schema-first |
| Node.js | 22.x LTS | Required by Vite 8 (22.12+) |
| PostgreSQL | 17.x | Latest stable in Docker |

### Starter Options Considered

**Monolithic full-stack starters (T3, RedwoodJS):** Rejected — bring routing, auth, and opinions we don't need. QuickTodo is deliberately simple.

**Community starter templates:** Evaluated several (DriftOS, matschik, PDMLab). Most are either too opinionated or include unnecessary dependencies.

**Official scaffolds + manual setup:** Selected — two lean services, minimal dependencies, full control.

### Selected Starter Approach

**Frontend:**
```bash
npm create vite@latest frontend -- --template react-ts
cd frontend && npm install -D @tailwindcss/vite
```

**Backend:**
```bash
mkdir backend && cd backend && npm init -y
npm install fastify @fastify/cors @fastify/rate-limit
npm install prisma @prisma/client
npm install -D typescript @types/node tsx vitest
npx prisma init
```

**Rationale:** Two lean official scaffolds for a clean monorepo. No CLI starter needed for 4 endpoints — manual Fastify setup is simpler and more transparent.

### ORM Decision: Prisma 7

**Selected:** Prisma 7 (pure TypeScript, schema-first, built-in migrations, Prisma Studio)

**Rationale:** Better tooling (Studio, migrations), extensive documentation, and Prisma 7's pure TypeScript rewrite eliminated historical performance concerns. For a single-table app, the generation step is trivial.

### Project Structure

```
quicktodo/
├── frontend/           # Vite + React + TypeScript + Tailwind
│   ├── src/
│   │   ├── components/ # 7 custom components
│   │   ├── api/        # API client (fetch wrapper)
│   │   ├── hooks/      # Custom React hooks
│   │   └── App.tsx     # Single-screen app (no router)
│   ├── index.html
│   ├── vite.config.ts
│   └── package.json
├── backend/            # Fastify + TypeScript + Prisma
│   ├── src/
│   │   ├── routes/     # Todo CRUD routes
│   │   ├── middleware/  # Rate limiting, session validation, security headers
│   │   ├── db/         # Prisma schema + client
│   │   └── server.ts   # Fastify app setup
│   ├── prisma/
│   │   └── schema.prisma
│   ├── tsconfig.json
│   └── package.json
├── docker-compose.yml  # Frontend + Backend + PostgreSQL
├── .env.example
└── README.md
```

### Architectural Decisions Provided by Starters

- **Language & Runtime:** TypeScript throughout, Node.js 22.x LTS
- **Styling:** Tailwind CSS v4 via `@tailwindcss/vite` — zero config
- **Build Tooling:** Vite 8 / Rolldown (frontend), `tsx` dev / `tsc` prod (backend)
- **Testing:** Vitest for unit/integration (both), Playwright for E2E
- **Code Organization:** Monorepo with independent `frontend/` and `backend/` packages
- **Development Experience:** Vite HMR (frontend), `tsx watch` auto-restart (backend)
- **Note:** Project initialization should be the first implementation story

## Core Architectural Decisions

### Decision Priority Analysis

**Critical Decisions (Block Implementation):**
- Session token mechanism: server-generated UUID v4
- Token storage: localStorage
- Token passing: custom `X-Session-Token` header
- REST API contract: 5 endpoints defined
- State management: React useState + useEffect
- ORM: Prisma 7 with PostgreSQL

**Important Decisions (Shape Architecture):**
- Error response format standardized
- API client: native fetch wrapper
- Data thresholds: 100 tasks, 500 chars, 30-day cleanup

**Deferred Decisions (Post-MVP):**
- None — this is finished software. All decisions are final.

### Data Architecture

**Prisma Schema:**

```prisma
model Session {
  id        String   @id @default(uuid())
  createdAt DateTime @default(now())
  lastSeen  DateTime @default(now())
  todos     Todo[]
}

model Todo {
  id          String   @id @default(uuid())
  text        String   @db.VarChar(500)
  completed   Boolean  @default(false)
  createdAt   DateTime @default(now())
  sessionId   String
  session     Session  @relation(fields: [sessionId], references: [id], onDelete: Cascade)
}
```

**Data model notes:**
- Two tables: `Session` and `Todo` with one-to-many relationship
- `Session.lastSeen` updated on every API request — enables TTL-based cleanup
- `Todo.text` capped at 500 characters via `@db.VarChar(500)` + application-level validation
- Cascade delete: removing a session removes all its todos
- UUIDs for all IDs — no sequential integers exposed

**Data thresholds:**
- Max 100 todos per session (enforced in application logic before insert)
- Max 500 characters per todo description (Prisma schema + Fastify validation)
- Sessions inactive for 30 days eligible for cleanup (cron job or lazy deletion)

**Session token mechanism:**
- Server generates UUID v4 via `POST /api/session`
- Client stores token in `localStorage` under key `quicktodo_session_token`
- Client sends token as `X-Session-Token` header on every subsequent request
- If no token in localStorage, client calls `POST /api/session` first
- If token exists but server returns 404 (session cleaned up), client requests a new one

### Authentication & Security

**No authentication system.** Session tokens replace auth. Security focused on:

- **Token validation middleware:** Every endpoint (except `/api/health` and `POST /api/session`) requires valid `X-Session-Token` header. Invalid/missing returns `401`.
- **Session isolation:** Queries always filter by `sessionId`. No endpoint accepts a sessionId parameter — always derived from token.
- **Rate limiting:** `@fastify/rate-limit` at 60 requests/minute per IP (NFR9). Applied globally.
- **Input sanitization:** Fastify JSON schema validation on all request bodies. Text stored as plain text.
- **Security headers:** `@fastify/helmet` — CSP, X-Content-Type-Options, X-Frame-Options, Referrer-Policy.
- **CORS:** `@fastify/cors` configured for frontend origin only. Dev: `localhost:5173`. Prod: environment variable.

### API & Communication Patterns

**REST API Contract:**

| Method | Endpoint | Request Body | Response | Auth |
|---|---|---|---|---|
| `POST` | `/api/session` | — | `{ "token": "uuid" }` | None |
| `GET` | `/api/todos` | — | `{ "todos": [...] }` | Required |
| `POST` | `/api/todos` | `{ "text": "string" }` | `{ "todo": {...} }` | Required |
| `PATCH` | `/api/todos/:id` | `{ "completed": boolean }` | `{ "todo": {...} }` | Required |
| `DELETE` | `/api/todos/:id` | — | `{ "success": true }` | Required |
| `GET` | `/api/health` | — | `{ "status": "ok", "db": "ok" }` | None |

**Todo response shape:**
```json
{
  "id": "uuid",
  "text": "Pick up prescription",
  "completed": false,
  "createdAt": "2026-04-10T08:12:00.000Z"
}
```

**Error response format:**
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Task description is required"
  }
}
```

**Error codes:**

| Code | HTTP Status | When |
|---|---|---|
| `VALIDATION_ERROR` | 400 | Invalid input (missing text, too long, wrong type) |
| `SESSION_REQUIRED` | 401 | Missing or invalid `X-Session-Token` header |
| `NOT_FOUND` | 404 | Todo ID doesn't exist or doesn't belong to session |
| `RATE_LIMITED` | 429 | Rate limit exceeded |
| `TASK_LIMIT` | 409 | Session has reached 100 task maximum |
| `INTERNAL_ERROR` | 500 | Unexpected server error |

### Frontend Architecture

**State management:** React `useState` + `useEffect`. No external state library.

```typescript
const [todos, setTodos] = useState<Todo[]>([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState<string | null>(null);
```

- Todos fetched on mount via `useEffect`
- Optimistic updates: modify local state immediately, revert on API failure
- No global state, no context, no reducers — one component tree with one list

**API client:** Native `fetch` with thin typed wrapper in `src/api/client.ts`:
- Automatically attaches `X-Session-Token` header
- Handles session creation if no token exists
- Parses JSON responses and extracts errors
- Returns typed responses matching API contract

### Infrastructure & Deployment

**Docker Compose services:**

| Service | Image | Port | Health Check |
|---|---|---|---|
| `frontend` | Multi-stage: Node build → Nginx serve | 80 | `curl http://localhost:80` |
| `backend` | Multi-stage: Node build → Node run | 3000 | `curl http://localhost:3000/api/health` |
| `db` | `postgres:17-alpine` | 5432 | `pg_isready` |

**Multi-stage Dockerfiles:**
- Build stage: install deps, compile TypeScript, build assets
- Production stage: copy only built artifacts, run as non-root user
- Frontend served via Nginx (static files from Vite build)
- Backend runs compiled JS via Node.js

**Environment variables:**

| Variable | Service | Default | Purpose |
|---|---|---|---|
| `DATABASE_URL` | backend | `postgresql://...` | Prisma connection string |
| `PORT` | backend | `3000` | Backend listen port |
| `CORS_ORIGIN` | backend | `http://localhost:80` | Allowed frontend origin |
| `RATE_LIMIT_MAX` | backend | `60` | Requests per minute per IP |
| `SESSION_TTL_DAYS` | backend | `30` | Inactive session cleanup threshold |
| `VITE_API_URL` | frontend | `http://localhost:3000` | Backend API URL |

**Health check implementation:**
- `GET /api/health` checks Fastify server + Prisma database connection
- Returns `{ "status": "ok", "db": "ok" }` or `{ "status": "degraded", "db": "error" }`
- Docker health check calls this endpoint every 30s

### Decision Impact Analysis

**Implementation Sequence:**
1. Project scaffold (frontend + backend + Docker Compose)
2. Database schema + Prisma setup
3. Session management (POST /api/session + middleware)
4. Todo CRUD endpoints
5. Frontend API client + state management
6. UI components (7 components from UX spec)
7. Error handling + optimistic UI
8. Security hardening (rate limiting, headers, validation)
9. Docker multi-stage builds + health checks
10. Testing (Vitest unit/integration + Playwright E2E)

**Cross-Component Dependencies:**
- Session middleware blocks all CRUD routes (must be built first)
- Prisma schema blocks all backend routes (must exist before any route)
- API client blocks all frontend components (they all call the API)
- Docker Compose config blocks deployment testing

## Implementation Patterns & Consistency Rules

### Naming Patterns

**File Naming:**

| Context | Convention | Example |
|---|---|---|
| React components | `PascalCase.tsx` | `TaskRow.tsx`, `EmptyState.tsx` |
| Utilities/helpers | `kebab-case.ts` | `api-client.ts`, `session-utils.ts` |
| Hooks | `camelCase.ts` with `use` prefix | `useTodos.ts`, `useSession.ts` |
| Tests | Same as source + `.test` | `TaskRow.test.tsx`, `todos.test.ts` |
| Route handlers | `kebab-case.ts` | `todos.ts`, `session.ts`, `health.ts` |
| Middleware | `kebab-case.ts` | `session-auth.ts`, `rate-limit.ts` |
| Config files | `kebab-case` | `vite.config.ts`, `tsconfig.json` |

**Code Naming:**

| Context | Convention | Example |
|---|---|---|
| Functions | `camelCase` | `getTodos()`, `createSession()` |
| Variables | `camelCase` | `sessionToken`, `isLoading` |
| Constants | `UPPER_SNAKE_CASE` | `MAX_TASK_COUNT`, `SESSION_TTL_DAYS` |
| Types/Interfaces | `PascalCase` | `Todo`, `ApiError`, `SessionResponse` |
| React components | `PascalCase` | `TaskRow`, `UndoToast` |
| React props types | `PascalCase` + `Props` | `TaskRowProps`, `TaskInputProps` |
| Event handlers | `handle` + `Event` | `handleSubmit`, `handleToggle`, `handleDelete` |
| Boolean variables | `is`/`has` prefix | `isLoading`, `isCompleted`, `hasError` |

**Database Naming (Prisma):**

| Context | Convention | Example |
|---|---|---|
| Model names | `PascalCase` (singular) | `Session`, `Todo` |
| Field names | `camelCase` | `createdAt`, `sessionId` |
| PostgreSQL tables | Auto-mapped to `snake_case` | `session`, `todo` |
| PostgreSQL columns | Auto-mapped to `snake_case` | `created_at`, `session_id` |

**API Naming:**

| Context | Convention | Example |
|---|---|---|
| Endpoints | Plural nouns, lowercase | `/api/todos`, `/api/session` |
| JSON fields | `camelCase` | `createdAt`, `sessionId` |
| Headers | `X-` prefix for custom | `X-Session-Token` |

### Structure Patterns

**Test Co-location:**

```
src/
├── components/
│   ├── TaskRow.tsx
│   ├── TaskRow.test.tsx
│   ├── TaskInput.tsx
│   └── TaskInput.test.tsx
├── api/
│   ├── client.ts
│   └── client.test.ts
e2e/
├── todo-crud.spec.ts
├── empty-state.spec.ts
└── error-handling.spec.ts
```

**Component file structure (single export per file):**

```typescript
// TaskRow.tsx
import type { Todo } from '@/api/client';

interface TaskRowProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function TaskRow({ todo, onToggle, onDelete }: TaskRowProps) {
  // component implementation
}
```

**Backend route file structure:**

```typescript
// routes/todos.ts
import type { FastifyInstance } from 'fastify';

export async function todoRoutes(fastify: FastifyInstance) {
  fastify.get('/api/todos', async (request, reply) => { ... });
  fastify.post('/api/todos', async (request, reply) => { ... });
  fastify.patch('/api/todos/:id', async (request, reply) => { ... });
  fastify.delete('/api/todos/:id', async (request, reply) => { ... });
}
```

**Import conventions:**
- Absolute imports using `@/` alias (maps to `src/`): `import { Todo } from '@/api/client'`
- No deep relative paths (`../../` is forbidden — use `@/`)
- Type imports use `import type` syntax
- External imports first, then internal imports, separated by blank line

### Format Patterns

**API response wrappers:**

```typescript
// Success responses — resource-specific wrapper
{ "todo": { ... } }           // Single item
{ "todos": [ ... ] }          // List
{ "token": "uuid" }           // Session creation
{ "success": true }           // Delete confirmation
{ "status": "ok", "db": "ok" } // Health check

// Error responses — consistent structure
{ "error": { "code": "VALIDATION_ERROR", "message": "..." } }
```

**Date format:** ISO 8601 strings in all API responses: `"2026-04-10T08:12:00.000Z"`

**Null handling:** Omit null fields from API responses rather than sending `"field": null`

### Process Patterns

**Error handling — backend:**

```typescript
try {
  // business logic
  return reply.status(200).send({ todo });
} catch (error) {
  if (error instanceof TaskLimitError) {
    return reply.status(409).send({
      error: { code: 'TASK_LIMIT', message: 'Maximum 100 tasks per session' }
    });
  }
  fastify.log.error(error);
  return reply.status(500).send({
    error: { code: 'INTERNAL_ERROR', message: 'Something went wrong' }
  });
}
```

**Error handling — frontend (optimistic UI):**

```typescript
const handleToggle = async (id: string) => {
  setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  try {
    await api.toggleTodo(id, !todo.completed);
  } catch {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    setError("That didn't work — try again?");
  }
};
```

**Loading state pattern:**

```typescript
const [loading, setLoading] = useState(true);
const [showLoader, setShowLoader] = useState(false);

useEffect(() => {
  const timer = setTimeout(() => setShowLoader(true), 200);
  fetchTodos().finally(() => {
    clearTimeout(timer);
    setLoading(false);
    setShowLoader(false);
  });
}, []);
```

**Logging — backend only:**
- Use Fastify's built-in `request.log` / `fastify.log` (pino)
- Log levels: `error` for failures, `warn` for rate limiting, `info` for startup
- Never log task content (NFR12) — log session IDs and operation types only

### Enforcement Guidelines

**All AI agents MUST:**
1. Follow naming conventions exactly — no exceptions for "readability" or "preference"
2. Use co-located test files — never create a separate `__tests__` directory
3. Use absolute imports via `@/` — never use relative paths beyond one level
4. Return the exact error response format — no variations per endpoint
5. Use `import type` for type-only imports
6. Handle errors using the optimistic UI pattern on frontend — no loading states for individual operations

## Project Structure & Boundaries

### Complete Project Directory Structure

```
quicktodo/
├── README.md
├── .gitignore
├── .env.example
├── docker-compose.yml
├── docker-compose.dev.yml
│
├── frontend/
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   ├── index.html
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── src/
│   │   ├── main.tsx
│   │   ├── App.tsx
│   │   ├── App.test.tsx
│   │   ├── index.css
│   │   ├── api/
│   │   │   ├── client.ts
│   │   │   └── client.test.ts
│   │   ├── components/
│   │   │   ├── TaskInput.tsx
│   │   │   ├── TaskInput.test.tsx
│   │   │   ├── TaskRow.tsx
│   │   │   ├── TaskRow.test.tsx
│   │   │   ├── TaskList.tsx
│   │   │   ├── TaskList.test.tsx
│   │   │   ├── EmptyState.tsx
│   │   │   ├── EmptyState.test.tsx
│   │   │   ├── UndoToast.tsx
│   │   │   ├── UndoToast.test.tsx
│   │   │   ├── ErrorMessage.tsx
│   │   │   ├── ErrorMessage.test.tsx
│   │   │   ├── LoadingState.tsx
│   │   │   └── LoadingState.test.tsx
│   │   ├── hooks/
│   │   │   ├── useTodos.ts
│   │   │   ├── useTodos.test.ts
│   │   │   ├── useSession.ts
│   │   │   └── useSession.test.ts
│   │   └── types/
│   │       └── index.ts
│   └── e2e/
│       ├── todo-crud.spec.ts
│       ├── empty-state.spec.ts
│       ├── error-handling.spec.ts
│       ├── accessibility.spec.ts
│       └── responsive.spec.ts
│
├── backend/
│   ├── package.json
│   ├── tsconfig.json
│   ├── Dockerfile
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── migrations/
│   └── src/
│       ├── server.ts
│       ├── server.test.ts
│       ├── routes/
│       │   ├── session.ts
│       │   ├── session.test.ts
│       │   ├── todos.ts
│       │   ├── todos.test.ts
│       │   ├── health.ts
│       │   └── health.test.ts
│       ├── middleware/
│       │   ├── session-auth.ts
│       │   ├── session-auth.test.ts
│       │   ├── error-handler.ts
│       │   └── error-handler.test.ts
│       ├── db/
│       │   └── client.ts
│       └── types/
│           └── index.ts
│
└── playwright.config.ts

```

### Architectural Boundaries

**API Boundary (frontend <> backend):**
- All communication via HTTP REST over `/api/*` endpoints
- Frontend never accesses database directly
- Session token in `X-Session-Token` header — only shared state
- Backend returns JSON, frontend consumes and renders
- CORS enforced: only configured frontend origin allowed

**Data Boundary (backend <> database):**
- All database access through Prisma client — no raw SQL
- Prisma client instantiated once in `db/client.ts`, imported by routes
- All queries scoped by `sessionId` — enforced in route handlers
- Migrations managed by Prisma

**Component Boundary (frontend internal):**
- `App.tsx` owns all state and passes down via props
- Components are stateless renderers — receive data, emit events via callbacks
- `hooks/useTodos.ts` encapsulates API calls + optimistic update logic
- `hooks/useSession.ts` encapsulates token management
- `api/client.ts` is the only file that calls `fetch`

### Requirements to Structure Mapping

| FR Category | Frontend Files | Backend Files |
|---|---|---|
| Task Management (FR1-7) | `TaskInput`, `TaskRow`, `TaskList`, `useTodos` | `routes/todos`, `prisma/schema` |
| Session Identity (FR8-12) | `useSession`, `api/client` | `routes/session`, `middleware/session-auth` |
| Data Persistence (FR13-16) | — | `routes/todos`, `db/client`, `prisma/schema` |
| UI States (FR17-21) | `EmptyState`, `LoadingState`, `ErrorMessage`, `App` | `middleware/error-handler` |
| Responsive (FR22-25) | All components (Tailwind responsive classes) | — |
| Accessibility (FR26-30) | All components (ARIA, keyboard, focus) | — |
| Abuse Prevention (FR31-33) | — | `middleware/session-auth`, `routes/todos` |
| Deployment (FR34-36) | `Dockerfile`, `nginx.conf` | `Dockerfile`, `routes/health`, `docker-compose.yml` |

### Data Flow

```
User Action → React Component → useTodos hook → api/client.ts
                                                      ↓
                                              HTTP + X-Session-Token
                                                      ↓
                                              Fastify Route Handler
                                                      ↓
                                              session-auth middleware
                                                      ↓
                                              Prisma Client → PostgreSQL
                                                      ↓
                                              JSON Response → api/client.ts
                                                      ↓
                                              useTodos hook → setState → Re-render
```

### Development Workflow

**Local development (without Docker):**
```bash
# Terminal 1: Database
docker-compose up db

# Terminal 2: Backend
cd backend && npx prisma migrate dev && npm run dev

# Terminal 3: Frontend
cd frontend && npm run dev
```

**Docker development:**
```bash
docker-compose -f docker-compose.yml -f docker-compose.dev.yml up
```

**Production build:**
```bash
docker-compose up --build
```

## Architecture Validation Results

### Coherence Validation

**Decision Compatibility:** All clear.
- TypeScript 5.x + React 19 + Vite 8 + Tailwind 4 — fully compatible
- Fastify 5 + Prisma 7 + PostgreSQL 17 — standard production stack
- Node.js 22 LTS — required by Vite 8, supports all chosen tools
- All Fastify plugins (@fastify/cors, rate-limit, helmet) maintained for Fastify 5
- No version conflicts or incompatibilities detected

**Pattern Consistency:** All clear.
- Naming conventions internally consistent across all layers
- API JSON camelCase matches TypeScript conventions
- Prisma PascalCase auto-maps to PostgreSQL snake_case
- Error response format defined once, used everywhere

**Structure Alignment:** All clear.
- Monorepo maps cleanly to Docker Compose services
- Co-located tests align with Vitest convention
- Absolute imports via `@/` work in both Vite and backend
- Every FR category maps to specific files

### Requirements Coverage Validation

**Functional Requirements: 36/36 covered.**

| FR Category | Status |
|---|---|
| Task Management (FR1-7) | Fully covered — CRUD endpoints + components + schema |
| Session Identity (FR8-12) | Fully covered — session endpoint + middleware + localStorage |
| Data Persistence (FR13-16) | Fully covered — Prisma + PostgreSQL + thresholds |
| UI States (FR17-21) | Fully covered — EmptyState, LoadingState, ErrorMessage |
| Responsive (FR22-25) | Fully covered — Tailwind responsive + layout spec |
| Accessibility (FR26-30) | Fully covered — UX spec ARIA/keyboard/focus |
| Abuse Prevention (FR31-33) | Fully covered — rate limiting + validation |
| Deployment (FR34-36) | Fully covered — Docker Compose + health + env vars |

**Non-Functional Requirements: 22/22 covered.**

| NFR Category | Status |
|---|---|
| Performance (NFR1-5) | Fully covered — Vite 8, optimistic UI, single-server |
| Security (NFR6-13) | Fully covered — validation, UUIDs, rate limiting, helmet |
| Accessibility (NFR14-19) | Fully covered — UX spec + Playwright axe-core |
| Reliability (NFR20-22) | Fully covered — health checks, error handler, Prisma retry |

### Gap Analysis Results

**No critical gaps.** Three minor implementation details:

1. **DB retry with backoff (NFR21)** — Prisma 7 has built-in connection retry. Configure in `db/client.ts`.
2. **Session cleanup scheduling (FR16)** — 30-day TTL defined, mechanism (cron/startup job/lazy deletion) deferred to implementation.
3. **Vite dev proxy** — `server.proxy['/api'] = 'http://localhost:3000'` in vite.config.ts.

### Architecture Completeness Checklist

- [x] Project context analyzed (36 FRs, 22 NFRs, 3 user journeys)
- [x] Scale and complexity assessed (low, single-server)
- [x] Technology stack specified with verified versions
- [x] Data model defined (Prisma schema)
- [x] API contract complete (6 endpoints, shapes, error codes)
- [x] Security architecture defined
- [x] Frontend architecture defined
- [x] Infrastructure defined (Docker Compose)
- [x] Naming conventions established
- [x] Structure patterns defined
- [x] Process patterns documented
- [x] Complete directory tree with every file
- [x] Requirements mapped to files
- [x] Data flow documented

### Architecture Readiness Assessment

**Overall Status: READY FOR IMPLEMENTATION**

**Confidence Level:** High

**First Implementation Priority:**
```bash
npm create vite@latest frontend -- --template react-ts
```
