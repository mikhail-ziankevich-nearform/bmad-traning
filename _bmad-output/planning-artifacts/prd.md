---
stepsCompleted:
  - "step-01-init"
  - "step-02-discovery"
  - "step-02b-vision"
  - "step-02c-executive-summary"
  - "step-03-success"
  - "step-04-journeys"
  - "step-05-domain"
  - "step-06-innovation"
  - "step-07-project-type"
  - "step-08-scoping"
  - "step-09-functional"
  - "step-10-nonfunctional"
  - "step-11-polish"
  - "step-12-complete"
classification:
  projectType: "web_app"
  domain: "general"
  complexity: "low"
  projectContext: "greenfield"
inputDocuments:
  - "_bmad-output/planning-artifacts/product-brief-bmad.md"
  - "_bmad-output/planning-artifacts/product-brief-bmad-distillate.md"
  - "docs/initial.md"
  - "docs/additional-requirements.md"
documentCounts:
  briefs: 2
  research: 0
  brainstorming: 0
  projectDocs: 2
workflowType: 'prd'
---

# Product Requirements Document - QuickTodo

**Author:** Mikhail
**Date:** 2026-04-10

## Executive Summary

QuickTodo is a no-account, zero-friction web application for personal task capture. It solves a specific problem: every major todo app puts a sign-up wall between users and their first task, and every simple tool eventually betrays its users by growing complex. QuickTodo does neither. It offers four operations — create, view, complete, delete — behind no authentication, no onboarding, and no feature roadmap. Data is scoped to the browser via a generated token. The target user is anyone who thinks "I need to remember this" and wants the lowest possible friction to write it down.

This is a NearForm AINE training deliverable (activity 4.2) built to production standards: containerized via Docker Compose, tested with Jest/Vitest and Playwright, WCAG AA accessible, and security-reviewed. When trade-offs arise, user experience wins.

### What Makes This Special

The product's differentiator is relief — the feeling of opening a tool that does exactly what you need and nothing more. No account creation, no permissions, no learning curve. In a market where Todoist, Microsoft To Do, and Google Tasks all require sign-up, and where the "anti-productivity-tool" movement is gaining traction, QuickTodo occupies a genuine gap: polished, instant-access task capture with no strings attached.

The core insight is that QuickTodo's competition isn't other todo apps — it's the friction itself. Zero friction combined with production-quality polish and a permanently fixed scope is the value proposition. This is finished software: it ships, it works, and it stops.

## Project Classification

- **Project Type:** Full-stack web application (responsive SPA frontend + REST API backend)
- **Domain:** General (standard software practices, no regulatory requirements)
- **Complexity:** Low (single-resource CRUD, no auth, no integrations)
- **Project Context:** Greenfield (new product, no existing codebase)

## Success Criteria

### User Success

- A first-time user creates their first task within 5 seconds of page load — zero onboarding, zero friction
- All four core actions (create, view, complete, delete) are completed without guidance or documentation
- Tasks persist reliably across browser refreshes and sessions
- The interface is immediately understandable on both desktop and mobile viewports
- The user's emotional response is relief: "this does exactly what I need and nothing more"

### Business Success

- All BMAD artifacts (project brief, PRD, architecture, stories) complete and demonstrate spec-driven methodology
- All engineering standards met (coverage, E2E, accessibility, security, containerization)
- All deliverables submitted: working app, test suites, Dockerfiles, docker-compose.yml, QA reports, README, AI integration log
- The project demonstrates mastery of spec-driven development using the BMAD framework

### Technical Success

- Minimum 70% meaningful code coverage (unit and integration tests via Jest/Vitest)
- Minimum 5 passing Playwright E2E tests covering: create todo, complete todo, delete todo, empty state, error handling
- Zero critical WCAG AA accessibility violations (audited via Lighthouse or axe-core)
- Application runs successfully via `docker-compose up` with no manual setup
- Health check endpoints report container status
- Security review passes with no critical findings (XSS, injection, etc.)
- Page load and interaction response times feel instantaneous under normal conditions

### Measurable Outcomes

| Metric | Target |
|---|---|
| Time to first task | < 5 seconds from page load |
| Core action discoverability | 100% completion without guidance |
| Data persistence | Zero data loss across refreshes/sessions |
| Code coverage | ≥ 70% meaningful coverage |
| E2E tests | ≥ 5 passing Playwright tests |
| Accessibility | Zero critical WCAG AA violations |
| Deployment | Single `docker-compose up` command |
| Security | Zero critical findings |

## Product Scope

### MVP Strategy

**Approach:** Experience MVP — the minimum feature set that delivers the full emotional promise of relief and zero friction. Every capability in scope exists because removing it would make the product feel broken, not minimal. There is nothing to cut and nothing to defer.

**Resource Requirements:** Solo developer with full-stack capability. The feature set is small but the quality bar is production-grade — testing, accessibility, containerization, and visual polish require discipline beyond the code itself.

### MVP Feature Set (Phase 1 = Final)

This is the complete v1 and the only planned version:

- Task creation, viewing, completion toggling, and deletion
- Responsive UI across desktop and mobile
- Persistent storage via backend REST API
- Anonymous session identity via browser-generated token
- Empty, loading, and error states
- Visual distinction between active and completed tasks
- WCAG AA accessibility (keyboard navigation, screen reader support, sufficient contrast)
- Containerized deployment via Docker Compose (multi-stage builds, health checks, non-root users)
- Comprehensive test suites: unit/integration (Jest/Vitest), E2E (Playwright)
- README with setup instructions
- AI integration log documenting agent usage, MCP servers, test generation, and limitations

**Core User Journeys Supported:**
- Maria (happy path): Create, view, complete, delete tasks across devices
- Dev (edge case): Graceful recovery from browser storage loss
- Kenji (shared device): Clean session isolation, no data leakage

### Post-MVP

Intentionally empty. QuickTodo is finished software. The scope is the product. If the architecture supports future additions like authentication or sync, that's a side effect of good engineering, not a planned destination. "Small and finished" is the vision — not a waypoint.

### Risk Mitigation

**Technical Risks:**

| Risk | Impact | Mitigation |
|---|---|---|
| Safari ITP evicts session token after 7 days of inactivity | User loses all tasks silently | Document limitation; consider localStorage + cookie dual-write; accept as trade-off of no-auth model |
| Unauthenticated API abuse (spam, storage exhaustion) | Service degradation or cost overrun | Rate limiting per IP/token, input validation, content size limits, max task count per session |
| Abandoned session data accumulates indefinitely | Storage growth without bound | Define data retention policy with TTL-based cleanup for sessions inactive beyond threshold |
| "Last 20%" polish takes longer than core implementation | Delivery delay, quality shortcuts | Prioritize polish from day one; test and accessibility work happens alongside features, not after |

**Market Risks:** Not applicable — training deliverable, not commercial product.

**Resource Risks:** Solo developer scope. The mitigation is the deliberately minimal feature set — four operations on one resource. The risk is not in the features but in the quality standards (testing, accessibility, Docker, documentation). Treat quality work as first-class tasks, not afterthoughts.

## User Journeys

### Journey 1: Maria — The Morning List Maker (Happy Path)

**Who she is:** Maria is a freelance graphic designer, 34, juggling client deadlines and personal errands. She doesn't want another app with boards and labels and priorities — she wants a place to dump what's in her head before her first coffee.

**Opening Scene:** It's 7:15 AM. Maria just remembered she needs to pick up a prescription, email a client revision, and buy printer ink. She grabs her phone, opens QuickTodo in her browser. No login. No "create your account." Just an empty list with a text input.

**Rising Action:** She types "Pick up prescription" and hits enter. It appears instantly. She adds "Email client revision — Henderson project" and "Printer ink." Three tasks, maybe eight seconds total. She sees them listed clearly — clean, readable, no clutter.

**Climax:** Later that afternoon, she opens QuickTodo on her phone again. Her tasks are there. She taps the checkbox next to "Pick up prescription" — it visually crosses off, unmistakably done. She feels a small hit of satisfaction. She deletes "Printer ink" because she found some in a drawer.

**Resolution:** By evening, her list has one item left. She doesn't think about the app. She doesn't manage it. It just worked. Tomorrow she'll do the same thing, and the day after. The app never asked her for anything — it just held her thoughts until she was done with them.

**Requirements revealed:** Task creation with instant feedback, task listing on load, completion toggling with clear visual state change, task deletion, data persistence across sessions, responsive mobile experience.

---

### Journey 2: Dev — The Browser Wipe Recovery (Edge Case)

**Who he is:** Dev is a university student, 21, using QuickTodo on his laptop to track assignment deadlines he jots down during lectures. He's not technical enough to understand browser storage mechanics.

**Opening Scene:** Dev has been using QuickTodo for two weeks. He has six tasks — three active, three completed. His laptop has been running slowly, so his roommate suggests clearing browser data. Dev clears everything.

**Rising Action:** He opens QuickTodo. The list is empty. His tasks are gone. For a moment he's confused — where did everything go?

**Climax:** The app doesn't crash, doesn't show a cryptic error. It shows the empty state — a clean, inviting screen that communicates "you have no tasks yet" rather than "something broke." Dev realizes his data was in this browser only. He starts fresh. It takes him 30 seconds to re-enter the three tasks he still cares about.

**Resolution:** Dev now understands the trade-off: no account means no sync, no recovery. He's fine with it — the convenience of no sign-up is worth more to him than persistence guarantees. The app set the right expectations by never promising more than it delivers.

**Requirements revealed:** Graceful empty state that feels intentional (not broken), new token generation on storage loss, no error state on fresh start, fast re-entry experience, UI that communicates device-bound nature of data without being preachy.

---

### Journey 3: Kenji — The Library Computer (Shared Device)

**Who he is:** Kenji is a 16-year-old high school student. He doesn't have a laptop — he uses the library's shared computers after school to do homework and keep track of things.

**Opening Scene:** Kenji sits down at a library computer. He opens QuickTodo in the browser. A fresh session — no one else's data, no leftover state from the previous user. Just an empty list ready for him.

**Rising Action:** He adds "Finish history essay draft," "Return library books," and "Ask coach about practice schedule." He works on his essay for an hour, checks off "Finish history essay draft." The visual completion feedback feels good.

**Climax:** The next day, Kenji sits at a different computer. He opens QuickTodo — empty list. His tasks from yesterday are gone because they were on the other machine. He's not surprised. He adds today's tasks. The value wasn't in long-term persistence — it was in having a clean, structured place to think for the session.

**Resolution:** For Kenji, QuickTodo works *because* it doesn't have accounts. No logging out, no worrying about the next person seeing his stuff, no credentials to remember. Each session is self-contained and private. The app's limitation is actually its feature in this context.

**Requirements revealed:** Clean session isolation (no data leakage between sessions/tokens), no residual UI state from previous users, functional value even within a single session, privacy by architecture (not by policy), zero-credential access.

---

### Journey Requirements Summary

| Capability | Revealed By |
|---|---|
| Instant task creation with immediate visual feedback | Maria, Kenji |
| Task list displayed on page load | Maria, Dev |
| Completion toggling with clear visual distinction | Maria, Kenji |
| Task deletion | Maria |
| Data persistence across browser sessions | Maria, Dev |
| Responsive design (desktop + mobile) | Maria |
| Graceful empty state (inviting, not broken) | Dev, Kenji |
| Session token generation and management | Dev, Kenji |
| Session isolation (no data leakage) | Kenji |
| Communicating device-bound data model | Dev |
| Fast re-entry after data loss | Dev |
| Zero-credential, zero-onboarding access | All three |

## Web App Specific Requirements

### Project-Type Overview

QuickTodo is a single-page application (SPA) with a REST API backend. The frontend renders entirely in the browser, communicating with the backend via HTTP. No server-side rendering, no SEO optimization, no real-time data push. The architecture is deliberately simple: one page, one resource, four operations.

### Browser Support

- **Target:** Evergreen browsers — latest 2 versions of Chrome, Firefox, Safari, Edge
- **Mobile:** Mobile Safari (iOS), Chrome (Android)
- **Excluded:** Internet Explorer, legacy browsers
- **Approach:** No polyfills for deprecated APIs. Modern JavaScript and CSS features are acceptable.

### Responsive Design

- **Desktop:** Standard viewport (1024px+), comfortable task list width, generous whitespace
- **Tablet:** Mid-range viewport (768px–1023px), adapted layout
- **Mobile:** Small viewport (<768px), touch-friendly tap targets, full-width layout
- **Interaction parity:** All four operations (create, view, complete, delete) must work identically across all viewports — no feature degradation on mobile

### Performance Targets

*Measurable thresholds defined in NFR1–NFR5. This section describes the design approach.*

- **First Contentful Paint:** < 1.5s on 3G connection
- **Time to Interactive:** < 3s on 3G connection
- **Interaction latency:** Task creation, completion, and deletion should feel instantaneous (< 200ms perceived response)
- **Approach:** Optimistic UI updates or fast round-trips — the user should never wait visibly for a server response during normal operation

### Accessibility (WCAG AA)

*Capabilities defined in FR26–FR30. Measurable thresholds in NFR14–NFR19. This section describes the design approach.*

- Full keyboard navigation for all operations (create, complete, delete, navigate task list)
- Screen reader support with proper ARIA labels, roles, and live regions for dynamic content
- Sufficient color contrast ratios (4.5:1 for normal text, 3:1 for large text)
- Focus management — visible focus indicators, logical tab order
- No information conveyed by color alone (completion status must be indicated by more than color)
- Auditable via Lighthouse or axe-core, automatable via Playwright

### Implementation Considerations

- No SEO requirements — no meta tags, sitemap, or SSR needed
- No real-time requirements — standard HTTP request-response is sufficient
- No native/platform features required — pure web implementation
- No offline/PWA support in v1 scope
- Frontend framework not prescribed — choose based on simplicity and developer productivity

## Functional Requirements

### Task Management

- **FR1:** User can create a new task by entering a short text description
- **FR2:** User can view all their tasks as a list upon opening the application
- **FR3:** User can mark an active task as complete
- **FR4:** User can mark a completed task as active (toggle completion)
- **FR5:** User can delete a task permanently
- **FR6:** User can distinguish between active and completed tasks visually
- **FR7:** User can see the creation timestamp for each task

### Session Identity

- **FR8:** System generates a unique session token for new visitors with no existing token
- **FR9:** System persists the session token in browser storage across sessions
- **FR10:** System scopes all task data to the session token (users only see their own tasks)
- **FR11:** System generates a fresh token when browser storage has been cleared, starting a clean session
- **FR12:** System isolates sessions so that no data from one token is accessible to another

### Data Persistence

- **FR13:** System persists task data durably on the server across browser refreshes and sessions
- **FR14:** System enforces a maximum task count per session to prevent unbounded storage
- **FR15:** System enforces a maximum character length for task descriptions
- **FR16:** System cleans up abandoned session data after a defined inactivity threshold

### User Interface States

- **FR17:** User sees a meaningful empty state when no tasks exist (inviting, not broken)
- **FR18:** User sees a loading state while task data is being retrieved
- **FR19:** User sees an error state with a recovery path when an operation fails
- **FR20:** User receives immediate visual feedback when creating, completing, or deleting a task
- **FR21:** User can understand and operate the interface without any guidance or documentation

### Responsive Experience

- **FR22:** User can perform all four core operations on desktop viewports (1024px+)
- **FR23:** User can perform all four core operations on tablet viewports (768px–1023px)
- **FR24:** User can perform all four core operations on mobile viewports (<768px)
- **FR25:** System provides touch-friendly tap targets on mobile devices

### Accessibility

- **FR26:** User can perform all operations using only a keyboard
- **FR27:** User can navigate the task list and all controls with screen reader software
- **FR28:** System provides visible focus indicators on all interactive elements
- **FR29:** System conveys task completion status through more than color alone (e.g., strikethrough, icon, text)
- **FR30:** System announces dynamic content changes to assistive technology (e.g., task added, task deleted)

### Abuse Prevention

- **FR31:** System rate-limits API requests per session token and/or IP address
- **FR32:** System validates and sanitizes all user input to prevent injection attacks
- **FR33:** System rejects task descriptions that exceed the maximum allowed length

### Deployment & Operations

- **FR34:** System exposes a health check endpoint reporting application and dependency status
- **FR35:** System runs as a containerized application via Docker Compose with no manual setup
- **FR36:** System supports configuration of environment-specific settings via environment variables

## Non-Functional Requirements

### Performance

- **NFR1:** Page load (First Contentful Paint) completes in < 1.5s on a 3G connection
- **NFR2:** Time to Interactive is < 3s on a 3G connection
- **NFR3:** Task creation, completion toggling, and deletion produce visible UI feedback in < 200ms
- **NFR4:** API response time for all CRUD operations is < 500ms under normal conditions
- **NFR5:** The application supports at least 100 concurrent sessions without degradation

### Security

- **NFR6:** All user input is validated and sanitized server-side to prevent XSS and injection attacks
- **NFR7:** Session tokens are cryptographically random and unpredictable (minimum 128-bit entropy)
- **NFR8:** API endpoints reject requests without a valid session token (except health check)
- **NFR9:** Rate limiting enforces a maximum of 60 API requests per minute per session/IP
- **NFR10:** Task content is stored as plain text — no HTML or script execution in stored data
- **NFR11:** HTTP security headers are configured (Content-Security-Policy, X-Content-Type-Options, X-Frame-Options)
- **NFR12:** No sensitive data is logged (no task content in application logs)
- **NFR13:** Security review produces zero critical findings across OWASP Top 10 categories

### Accessibility

- **NFR14:** Zero critical WCAG AA violations as measured by Lighthouse or axe-core automated audit
- **NFR15:** Color contrast ratios meet WCAG AA minimums (4.5:1 normal text, 3:1 large text)
- **NFR16:** All interactive elements are reachable and operable via keyboard alone
- **NFR17:** Focus order follows a logical reading sequence with no focus traps
- **NFR18:** Dynamic content updates are announced to screen readers via ARIA live regions
- **NFR19:** Touch targets on mobile are at least 44x44 CSS pixels

### Reliability

- **NFR20:** Application starts successfully and passes health checks within 30 seconds of `docker-compose up`
- **NFR21:** Application recovers gracefully from transient database connection failures (retry with backoff)
- **NFR22:** No user-facing operation produces an unhandled error — all failures show the error state UI
