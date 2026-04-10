---
title: "Product Brief Distillate: QuickTodo"
type: llm-distillate
source: "product-brief-bmad.md"
created: "2026-04-10"
purpose: "Token-efficient context for downstream PRD creation"
---

## Competitive Landscape

- **Todoist**: Freemium, 40M+ users, natural language input. Gaps: feature creep, free tier increasingly restricted, requires account, power features overwhelm simple-list users
- **Microsoft To Do**: Free, M365 integrated. Gaps: requires Microsoft account, sync reliability issues, tightly coupled to MS ecosystem, slow startup
- **Apple Reminders**: Built into iOS/macOS, deep OS integration. Gaps: Apple-only, no web app, no API, limited formatting
- **Google Tasks**: Minimal list in Gmail/Calendar sidebar. Gaps: extremely limited even for a simple app, poor standalone experience, feels like an afterthought
- **Things 3**: Premium one-time purchase, gold standard for "minimal yet complete." Gaps: Apple-only, no web, no free tier ($50 Mac/$10 iOS), no API
- **Key finding**: Nearly every competitor requires account creation. No-auth instant access is a genuine market gap among polished options
- **Real competition may not be todo apps**: Native phone notes, text messages to self, voice assistants — already authenticated at device level. The sign-up wall thesis should be validated

## Market Context

- Task management software market ~$3.5-4.5B in 2024, growing 13-15% CAGR through 2030
- AI integration (auto-prioritization, smart scheduling) became dominant differentiator in 2024-2025 — creates counter-opportunity for deliberately AI-free simplicity
- "Anti-productivity-tool" movement gaining traction: users fatigued by complex tools actively seek "just a list"
- Open-source/self-hostable alternatives (Vikunja, Planka, Nullboard) growing due to subscription fatigue and privacy concerns
- Todo app is the most-built portfolio project in software — differentiation requires exceptional polish, not feature completion

## User Sentiment (from aggregated Reddit/HN/app store reviews)

- #1 complaint: forced account creation / sign-up walls — users wanting quick capture abandon apps requiring onboarding
- Todo apps become "graveyards" — apps that make completion feel satisfying (animations, clear feedback) retain users longer
- Feature bloat is #2 frustration: users start simple, updates add complexity until app feels heavy
- Performance is table stakes: "feels snappy" / "instant" are top positive descriptors; any perceptible lag is a deal-breaker
- Data loss/sync issues generate the most emotional negative reviews

## Training Deliverable Requirements

- **Context**: NearForm AINE training pathway, activity 4.2 — spec-driven development using BMAD
- **Testing stack**: Jest/Vitest for unit tests, Playwright for E2E tests
- **Coverage targets**: Minimum 70% meaningful code coverage, minimum 5 passing Playwright E2E tests
- **E2E test scenarios must cover**: create todo, complete todo, delete todo, empty state, error handling
- **Docker**: Multi-stage Dockerfiles for frontend and backend, non-root users, health check endpoints, docker-compose.yml orchestrating all containers
- **Environment config**: Support dev/test environments through env vars and compose profiles
- **Accessibility**: WCAG AA compliance, zero critical violations, audited via Lighthouse or axe-core (automatable via Playwright)
- **Security review**: AI-assisted code review for XSS, injection, and other common vulnerabilities; findings documented
- **Performance testing**: Chrome DevTools analysis, issues documented
- **QA integration from day one**: Tests written alongside implementation, not bolted on after
- **AI integration log required**: Document agent usage, MCP server usage, test generation assistance, debugging with AI, limitations encountered
- **Deliverables**: BMAD artifacts, working app, test suites, Dockerfiles + docker-compose.yml, QA reports (coverage, accessibility, security), README with setup instructions, documentation of how BMAD guided implementation
- **Support channel**: #aine-training-support in Slack

## Rejected Ideas and Explicit Exclusions

- **No future expansion planned**: User confirmed deliberate simplicity is the permanent identity, not a starting point for growth
- **No auth in v1**: Accepted trade-off; architecture should not block future addition but it's not a roadmap item
- **No multi-device sync**: Data is device-bound by design; accepted consequence of no-auth model
- **No search/filter/sort**: Task list presented as-is; minimalism is intentional
- **No offline/PWA support**: Excluded from v1 scope
- **No data export/import**: Excluded from v1 scope
- **No prioritization, deadlines, or due dates**: Excluded to maintain simplicity
- **No notifications or reminders**: Excluded from v1

## Technical Context and Requirements Hints

- **Data model**: Short text description + boolean completion status + creation timestamp
- **Data isolation without auth**: Scoped to browser session via generated token — architectural details (token storage mechanism, server-side scoping) must be defined in PRD
- **Browser storage risk**: Safari ITP aggressively purges data from sites not visited in 7 days; localStorage/cookie-based tokens are inherently fragile. PRD should address eviction mitigation
- **API design**: Clean REST API supporting CRUD on a single resource (todos). "Well-defined" suggests contract should be documented. PRD should specify endpoints, methods, request/response shapes, error format
- **Abuse mitigation required**: Unauthenticated write endpoint needs rate limiting, content size limits, input validation. This is a certainty, not a theoretical risk
- **Frontend**: Responsive across desktop and mobile, optimistic UI or fast round-trips for instant feel. No specific framework prescribed
- **Backend**: No specific language/framework prescribed
- **Database**: No specific tech prescribed, but must provide durable persistence (not in-memory, not localStorage-only)
- **Performance bar**: "Interactions feel instantaneous under normal conditions"
- **Empty state UX is critical**: With minimal features, an empty screen risks feeling incomplete rather than minimal. Thoughtful empty states, micro-interactions, and visual design cross the "real product" threshold

## Reviewer Insights Worth Preserving

- **Privacy as differentiator**: No account = no email harvested, no usage tracking tied to identity. Architecture makes surveillance impossible by design. Resonates beyond convenience users — privacy-conscious, regulated environments
- **Accessibility as competitive advantage**: Four-operation interface is inherently more accessible. Users with cognitive disabilities, ADHD, limited tech literacy are structurally failed by complex todo apps. This is a meaningful user segment
- **"Finished software" philosophy**: Growing backlash against software that never stops changing. QuickTodo can embody this — software that ships, works, and stops. Contrarian positioning that's culturally resonant
- **Shared device utility**: No accounts means uniquely suited to library computers, family tablets, classroom devices, kiosks. No logout needed, no data leakage between sessions
- **Completion satisfaction matters**: Users report todo apps become graveyards. Visual feedback on task completion (animations, clear state change) directly impacts retention
- **The exclusion list tells a story**: Each deliberate exclusion has rationale. Articulating WHY (not just what) strengthens credibility and makes minimalism feel principled

## Open Questions for PRD

- What is the exact token generation and storage mechanism for anonymous session identity?
- What happens when browser storage is evicted? Silent failure? Warning? Graceful degradation?
- What are the specific rate limiting thresholds for the unauthenticated API?
- What is the maximum task count per session? Is there a ceiling?
- What is the data retention policy? Do abandoned sessions get cleaned up? After how long?
- Should the UI communicate the device-bound nature of data, and if so, how prominently?
- What are the target viewport breakpoints and device classes?
- What interaction patterns for complete and delete? (swipe, icon click, checkbox — discoverability varies)
