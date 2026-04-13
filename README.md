# QuickTodo

A no-account, zero-friction web application for personal task capture. Open it, type a task, check it off when it's done. No sign-up, no onboarding, no feature creep.

## Tech Stack

- **Frontend:** React 19 + TypeScript + Vite 8 + Tailwind CSS 4
- **Backend:** Fastify 5 + TypeScript + Prisma 7
- **Database:** PostgreSQL 17
- **Testing:** Vitest (unit/integration) + Playwright (E2E)
- **Deployment:** Docker Compose

## Prerequisites

- Node.js 22.x LTS
- Docker and Docker Compose

## Quick Start (Development)

```bash
# 1. Start PostgreSQL
docker-compose up db -d

# 2. Set up backend
cd backend
cp ../.env.example .env
npm install
npx prisma migrate dev --name init
npm run dev

# 3. Set up frontend (new terminal)
cd frontend
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## Docker Deployment (Production)

```bash
docker-compose up --build
```

The app will be available at http://localhost:80.

## Running Tests

### Frontend (unit + integration)
```bash
cd frontend
npm run test
```

### Backend (unit + integration)
```bash
# Requires PostgreSQL running
cd backend
npm run test
```

### E2E Tests
```bash
# Requires both frontend and backend running
npx playwright test
```

## Project Structure

```
├── frontend/           # React SPA (Vite + Tailwind)
│   ├── src/
│   │   ├── components/ # TaskInput, TaskRow, TaskList, EmptyState, UndoToast, ErrorMessage, LoadingState
│   │   ├── hooks/      # useSession, useTodos
│   │   ├── api/        # Typed fetch wrapper with session management
│   │   └── types/      # Shared TypeScript interfaces
│   └── Dockerfile
├── backend/            # Fastify REST API
│   ├── src/
│   │   ├── routes/     # session, todos, health
│   │   ├── middleware/  # session-auth, error-handler
│   │   └── db/         # Prisma client singleton
│   ├── prisma/         # Schema and migrations
│   └── Dockerfile
├── e2e/                # Playwright E2E tests
├── docker-compose.yml  # Full stack orchestration
└── .env.example        # Environment variable template
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/session | Create anonymous session |
| GET | /api/todos | List all tasks for session |
| POST | /api/todos | Create a new task |
| PATCH | /api/todos/:id | Toggle task completion |
| DELETE | /api/todos/:id | Delete a task |
| GET | /api/health | Health check with DB status |

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| DATABASE_URL | — | PostgreSQL connection string |
| PORT | 3000 | Backend server port |
| CORS_ORIGIN | http://localhost:5173 | Allowed frontend origin |
| RATE_LIMIT_MAX | 60 | Max requests per minute per IP |
| SESSION_TTL_DAYS | 30 | Days before inactive sessions are cleaned |
| VITE_API_URL | http://localhost:3000 | Backend URL for frontend |

## BMAD Framework

This project was built using the [BMad Method](https://bmad-method.org) for spec-driven development. Planning artifacts are in `_bmad-output/planning-artifacts/`:

- Product Requirements Document (PRD)
- UX Design Specification
- Architecture Decision Document
- Epics and Stories breakdown
- Implementation readiness reports
