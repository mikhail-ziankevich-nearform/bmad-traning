# AI Integration Log — QuickTodo

## Agent Usage

| Phase | Agent/Skill | What it did |
|-------|-------------|-------------|
| Planning | bmad-create-prd | Created PRD with 36 FRs, 22 NFRs through guided facilitation |
| Planning | bmad-create-ux-design | Designed complete UX specification: Paper Minimal direction, warm neutrals, 7 components |
| Solutioning | bmad-create-architecture | Defined tech stack (React/Fastify/Prisma/PostgreSQL), API contract, project structure |
| Solutioning | bmad-create-epics-and-stories | Broke down into 5 epics, 23 stories with acceptance criteria |
| Validation | bmad-check-implementation-readiness | Verified all artifacts aligned, 100% FR coverage |
| Implementation | bmad-create-story | Created detailed story files with developer guardrails |
| Implementation | bmad-dev-story | Implemented stories with tests |
| Implementation | bmad-code-review | Adversarial code review after each story |

## MCP Server Usage

_Document any MCP servers used during development._

## Test Generation

- Frontend unit tests generated alongside components (co-located .test.tsx files)
- API client tests with mocked fetch
- React hook tests with @testing-library/react renderHook
- E2E test scenarios written for Playwright

## Debugging with AI

- Prisma 7 breaking changes: adapter-pg required instead of datasourceUrl
- dotenv not loaded in server.ts causing DB connection failure
- CORS missing DELETE method
- Content-Type header on bodyless DELETE requests
- TypeScript 6 deprecating baseUrl
- Tailwind v4 CSS-first configuration (no tailwind.config.js)

## Limitations Encountered

- Backend integration tests require a running PostgreSQL instance — cannot run in pure unit test mode
- Docker Desktop must be running for database operations
- Prisma migrations require database connectivity
- E2E tests require both frontend and backend servers running
