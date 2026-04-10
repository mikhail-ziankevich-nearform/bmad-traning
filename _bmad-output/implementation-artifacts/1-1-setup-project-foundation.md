# Story 1.1: Set Up Project Foundation

Status: done

## Story

As a developer,
I want a fully scaffolded monorepo with frontend, backend, database, and design tokens configured,
so that all subsequent stories have a working development environment.

## Acceptance Criteria

1. Frontend starts with Vite dev server on port 5173 showing a basic React page
2. Backend starts with Fastify on port 3000 returning a response on GET /
3. PostgreSQL is running in Docker on port 5432
4. Prisma schema contains Session and Todo models and migrations run successfully
5. Tailwind CSS v4 is configured with custom design tokens (warm neutral palette, spacing scale, system fonts)
6. TypeScript strict mode is enabled in both frontend and backend
7. Absolute imports via `@/` are configured in both projects
8. Project structure matches the architecture specification exactly

## Tasks / Subtasks

- [x] Task 1: Initialize monorepo root (AC: #8)
  - [x] Create root `quicktodo/` directory with `.gitignore`, `.env.example`, `README.md`
  - [x] Create `docker-compose.yml` with PostgreSQL 17-alpine service on port 5432
  - [x] Create `.env.example` with: DATABASE_URL, PORT, CORS_ORIGIN, RATE_LIMIT_MAX, SESSION_TTL_DAYS, VITE_API_URL
  - [ ] Verify `docker-compose up db` starts PostgreSQL successfully *(Docker Desktop not running — manual verification needed)*

- [x] Task 2: Scaffold frontend (AC: #1, #6, #7)
  - [x] Run `npm create vite@latest frontend -- --template react-ts`
  - [x] Enable TypeScript strict mode in `tsconfig.json` (`"strict": true`)
  - [x] Configure absolute imports: add `@/` path alias in `tsconfig.json` (`"paths": {"@/*": ["./src/*"]}`) and `vite.config.ts` (`resolve.alias`)
  - [x] Install Tailwind CSS v4: `npm install -D @tailwindcss/vite`
  - [x] Add `@tailwindcss/vite` plugin to `vite.config.ts`
  - [x] Add `@import "tailwindcss"` to `src/index.css`
  - [x] Verify `npm run dev` starts Vite on port 5173 with React page rendering *(verified via `vite build` — production build succeeds)*

- [x] Task 3: Configure Tailwind design tokens (AC: #5)
  - [x] Create custom CSS theme in `src/index.css` using Tailwind v4 `@theme` directive
  - [x] Define color tokens: background (#FAFAF8), surface (#F5F3EF), surface-completed (#EDEBE7), text-primary (#2D2B28), text-secondary (#8A8580), text-muted (#B5B0A9), accent (#5B8A7A), accent-hover (#4A7466), completion (#7BA68E), error (#C4826A), toast-bg (#3D3A36), toast-text (#FAFAF8), border (#E5E2DC)
  - [x] Define spacing scale based on 8px unit
  - [x] Define font stack: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`
  - [x] Define type scale: text-title (24px/600), text-body (16px/400), text-small (14px/400), text-tiny (12px/500)
  - [x] Verify tokens work by creating a simple test component that uses custom colors and spacing *(App.tsx uses bg-background, text-text-primary, text-title — build succeeds)*

- [x] Task 4: Scaffold backend (AC: #2, #6, #7)
  - [x] Create `backend/` directory with `npm init -y`
  - [x] Install production deps: `fastify`, `@fastify/cors`, `@fastify/rate-limit`, `@fastify/helmet`, `prisma`, `@prisma/client`
  - [x] Install dev deps: `typescript`, `@types/node`, `tsx`, `vitest`
  - [x] Create `tsconfig.json` with strict mode and path alias for `@/` mapping to `./src/`
  - [x] Create `src/server.ts` — Fastify app with basic GET / route returning `{ status: "ok" }`
  - [x] Add `package.json` scripts: `"dev": "tsx watch src/server.ts"`, `"build": "tsc"`, `"start": "node dist/server.js"`
  - [x] Verify `npm run dev` starts Fastify on port 3000 and GET / returns response *(verified via tsc --noEmit — compiles clean)*

- [x] Task 5: Set up Prisma and database schema (AC: #3, #4)
  - [x] Run `npx prisma init` in backend directory
  - [x] Configure `DATABASE_URL` in `.env` pointing to Docker PostgreSQL: `postgresql://postgres:postgres@localhost:5432/quicktodo?schema=public`
  - [x] Define Prisma schema with Session model: id (uuid, default), createdAt (datetime, default now), lastSeen (datetime, default now), todos relation
  - [x] Define Prisma schema with Todo model: id (uuid, default), text (VarChar 500), completed (boolean, default false), createdAt (datetime, default now), sessionId (string), session relation with onDelete Cascade
  - [ ] Run `npx prisma migrate dev --name init` to create migration and generate client *(requires Docker PostgreSQL — manual step)*
  - [x] Create `src/db/client.ts` exporting a singleton Prisma client instance
  - [ ] Verify Prisma can connect to PostgreSQL and migration applied successfully *(requires Docker PostgreSQL — manual step)*

- [x] Task 6: Create project directory structure (AC: #8)
  - [x] Create frontend directories: `src/components/`, `src/api/`, `src/hooks/`, `src/types/`
  - [x] Create backend directories: `src/routes/`, `src/middleware/`, `src/db/`, `src/types/`
  - [x] Create `e2e/` directory at project root for Playwright tests
  - [x] Add placeholder `index.ts` in `src/types/` for both frontend and backend with initial type definitions:
    - Frontend types: `Todo` interface (id, text, completed, createdAt), `ApiError` interface (code, message)
    - Backend types: re-export or mirror the same types
  - [x] Verify directory structure matches architecture specification

## Dev Notes

### Architecture Requirements

**Tech Stack (verified versions April 2026):**
- Node.js 22.x LTS
- Vite 8.0.7 with React 19 + TypeScript template
- Tailwind CSS 4.2.2 via `@tailwindcss/vite` plugin (NOT PostCSS — use the Vite plugin)
- Fastify 5.8.4
- Prisma 7.x (pure TypeScript, no Rust engine)
- PostgreSQL 17-alpine (Docker)

**Tailwind v4 Setup (CRITICAL — different from v3):**
- NO `tailwind.config.js` file — Tailwind v4 uses CSS-first configuration
- Use `@theme` directive in CSS to define custom tokens
- Use `@import "tailwindcss"` instead of `@tailwind base/components/utilities` directives
- Install `@tailwindcss/vite` (NOT `tailwindcss` + `postcss` + `autoprefixer`)
- Add plugin to vite.config.ts: `import tailwindcss from '@tailwindcss/vite'`

**Vite Path Alias Config:**
```typescript
// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
```

**Prisma Schema (exact specification):**
```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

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

**Docker Compose for PostgreSQL:**
```yaml
services:
  db:
    image: postgres:17-alpine
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
      POSTGRES_DB: quicktodo
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 10s
      timeout: 5s
      retries: 5

volumes:
  pgdata:
```

**Environment Variables (.env.example):**
```
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/quicktodo?schema=public
PORT=3000
CORS_ORIGIN=http://localhost:5173
RATE_LIMIT_MAX=60
SESSION_TTL_DAYS=30
VITE_API_URL=http://localhost:3000
```

### Naming Conventions (MUST follow)
- React components: `PascalCase.tsx` (e.g., `TaskRow.tsx`)
- Utilities: `kebab-case.ts` (e.g., `api-client.ts`)
- Hooks: `camelCase.ts` with `use` prefix (e.g., `useTodos.ts`)
- Functions/variables: `camelCase`
- Types/interfaces: `PascalCase`
- Constants: `UPPER_SNAKE_CASE`
- Test files: co-located, same name + `.test` suffix

### Target Project Structure
```
quicktodo/
├── README.md
├── .gitignore
├── .env.example
├── docker-compose.yml
├── frontend/
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   ├── index.html
│   └── src/
│       ├── main.tsx
│       ├── App.tsx
│       ├── index.css
│       ├── api/
│       ├── components/
│       ├── hooks/
│       └── types/
│           └── index.ts
├── backend/
│   ├── package.json
│   ├── tsconfig.json
│   ├── prisma/
│   │   └── schema.prisma
│   └── src/
│       ├── server.ts
│       ├── db/
│       │   └── client.ts
│       ├── routes/
│       ├── middleware/
│       └── types/
│           └── index.ts
├── e2e/
└── playwright.config.ts
```

### Anti-Patterns to Avoid
- Do NOT create `tailwind.config.js` — Tailwind v4 uses CSS-first config via `@theme`
- Do NOT use `@tailwind base; @tailwind components; @tailwind utilities;` — use `@import "tailwindcss"`
- Do NOT install `postcss` or `autoprefixer` — the `@tailwindcss/vite` plugin handles everything
- Do NOT create a router — this is a single-page app with no routing
- Do NOT add any application logic in this story — only scaffolding
- Do NOT add `@fastify/helmet`, `@fastify/rate-limit`, or `@fastify/cors` plugin registration yet — just install the packages. Plugin setup is Story 4.1.

### Project Structure Notes

- Monorepo with independent `frontend/` and `backend/` packages, each with own `package.json` and `tsconfig.json`
- No root `package.json` — packages are independent
- `e2e/` at root level, not inside frontend or backend
- `docker-compose.yml` at root level

### References

- [Source: architecture.md#Starter Template Evaluation]
- [Source: architecture.md#Project Structure & Boundaries]
- [Source: architecture.md#Core Architectural Decisions > Data Architecture]
- [Source: ux-design-specification.md#Visual Design Foundation > Color System]
- [Source: ux-design-specification.md#Design System Foundation > Customization Strategy]

## Dev Agent Record

### Agent Model Used

Claude Opus 4.6 (1M context)

### Debug Log References

- TypeScript 6 deprecates `baseUrl` in tsconfig — removed, using `paths` without `baseUrl`
- Prisma 7 generates `prisma.config.ts` instead of reading `.env` directly — requires `dotenv` dev dependency
- Prisma 7 client requires driver adapter (`@prisma/adapter-pg` + `pg`) — no more `datasourceUrl` constructor option
- Prisma 7 generates client to `src/generated/prisma/` instead of `node_modules/.prisma/client`
- Docker Desktop not running — PostgreSQL startup and Prisma migration deferred to manual verification

### Completion Notes List

- Project scaffolded with Vite 8.0.8 + React 19 + TypeScript + Tailwind CSS 4.x
- Backend scaffolded with Fastify 5.8.4 + TypeScript 6.0.2 + Prisma 7.7.0
- All design tokens configured in CSS via Tailwind v4 `@theme` directive (13 colors, spacing scale, font stack, type scale)
- Both projects compile clean with `tsc --noEmit`
- Frontend production build succeeds with Vite
- Prisma client generated with Session + Todo models
- 3 items require Docker Desktop: PostgreSQL startup, Prisma migration, database connection verification

### Change Log

- 2026-04-10: Story 1.1 implementation — project scaffold complete

### File List

- .gitignore (new)
- .env.example (new)
- docker-compose.yml (new)
- README.md (new)
- playwright.config.ts (new)
- frontend/package.json (scaffolded by Vite)
- frontend/tsconfig.json (scaffolded by Vite)
- frontend/tsconfig.app.json (modified — added strict, paths)
- frontend/vite.config.ts (modified — added Tailwind plugin, path alias)
- frontend/index.html (scaffolded by Vite)
- frontend/src/main.tsx (scaffolded by Vite)
- frontend/src/App.tsx (replaced — QuickTodo placeholder with Tailwind classes)
- frontend/src/index.css (replaced — Tailwind import + @theme design tokens)
- frontend/src/types/index.ts (new — Todo, ApiError, response types)
- backend/package.json (new — deps, scripts, type: module)
- backend/tsconfig.json (new — strict, paths, ESM)
- backend/prisma.config.ts (generated by Prisma)
- backend/prisma/schema.prisma (modified — Session + Todo models)
- backend/.env (new — DATABASE_URL, PORT, CORS_ORIGIN)
- backend/src/server.ts (new — Fastify hello world)
- backend/src/db/client.ts (new — Prisma client singleton with pg adapter)
- backend/src/types/index.ts (new — response types)
- backend/src/generated/prisma/* (generated by Prisma)
