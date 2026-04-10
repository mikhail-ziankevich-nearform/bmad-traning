# QuickTodo

A no-account, zero-friction web application for personal task capture. Open it, type a task, check it off when it's done.

## Prerequisites

- Node.js 22.x LTS
- Docker and Docker Compose

## Quick Start

```bash
# Start PostgreSQL
docker-compose up db -d

# Backend
cd backend
cp ../.env.example .env
npm install
npx prisma migrate dev
npm run dev

# Frontend (new terminal)
cd frontend
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## Docker Deployment

```bash
docker-compose up --build
```

## Project Structure

```
├── frontend/    # Vite + React + TypeScript + Tailwind CSS
├── backend/     # Fastify + TypeScript + Prisma
├── e2e/         # Playwright E2E tests
└── docker-compose.yml
```
