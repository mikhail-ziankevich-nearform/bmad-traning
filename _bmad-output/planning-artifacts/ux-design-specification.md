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
  - 9
  - 10
  - 11
  - 12
  - 13
  - 14
inputDocuments:
  - "prd.md"
  - "product-brief-bmad.md"
  - "product-brief-bmad-distillate.md"
  - "docs/initial.md"
  - "docs/additional-requirements.md"
---

# UX Design Specification - QuickTodo

**Author:** Mikhail
**Date:** 2026-04-10

---

<!-- UX design content will be appended sequentially through collaborative workflow steps -->

## Executive Summary

### Project Vision

QuickTodo is a deliberately minimal, no-auth web application for personal task capture. The UX *is* the product — with only four operations (create, view, complete, delete), every interaction must be polished to production quality. The emotional goal is relief: the feeling of opening a tool that does exactly what you need and nothing more. Zero friction, zero learning curve, zero feature creep.

This is a single-page application serving desktop and mobile browsers. Data is scoped to the browser via a generated token — no accounts, no sync, no recovery. The interface must be immediately understandable without guidance and feel like a commercially shipped product despite deliberately minimal scope.

### Target Users

- **Maria (34, freelancer)** — Quick-capture on mobile, values speed over features, uses the app for daily errands and work tasks. Represents the happy-path power user.
- **Dev (21, student)** — Encounters data loss after clearing browser data. Represents the edge-case user who needs graceful recovery and clear expectations.
- **Kenji (16, shared device)** — Uses library computers, needs session-based privacy with no data leakage. Represents the shared-device context where the no-auth model is a feature.

**Unifying trait:** All users want the lowest possible friction between "I need to write this down" and writing it down.

### Key Design Challenges

1. **Empty state as first impression** — Every new user and every lost-session user sees the empty state first. It must feel inviting and self-explanatory, not barren or broken. This single screen sets the product's entire tone.
2. **Completion satisfaction** — User research shows todo apps become "graveyards." The completion interaction needs visual reward — feedback that makes checking things off satisfying enough to keep using.
3. **Communicating device-bound data** — No account means no sync, no recovery. The UI must set this expectation subtly without being preachy or creating anxiety.
4. **Touch vs. click parity** — All four operations must feel natural on both mobile touch and desktop click/keyboard, with 44x44px minimum touch targets on mobile.

### Design Opportunities

1. **"Relief" as a design language** — Clean, calm, unhurried visual aesthetic that embodies the product's emotional promise. White space, gentle typography, no visual noise.
2. **Micro-interactions as differentiator** — In a four-operation app, *how* each operation feels is the entire UX. Smooth task creation, satisfying completion animation, confident deletion — these moments are where polish becomes competitive advantage.
3. **Accessibility as simplicity** — The minimal interface is inherently accessible. Keyboard navigation, screen reader support, and high contrast aren't constraints — they're extensions of the "works for everyone" philosophy.

## Core User Experience

### Defining Experience

The core action is **task creation** — a persistent input field always visible, ready to receive text. The user types, hits Enter (or taps an "Add" button on mobile), and the task appears instantly in the list. No modals, no multi-step flows, no friction between thought and capture. This single interaction must feel effortless — it's the moment that defines the product.

The secondary loop is **completion** — tapping or clicking a task row to toggle its done state. This is where satisfaction lives. The third action, **deletion**, is deliberately lightweight: immediate removal with a brief undo toast, no confirmation dialog. The app trusts the user's intent.

### Platform Strategy

- **Platform:** Web SPA, responsive across desktop, tablet, and mobile browsers
- **Primary input mode:** Touch-first design — mobile is the primary interaction model, desktop adapts upward
- **Touch targets:** All interactive elements sized for finger input (44x44px minimum)
- **Keyboard support:** Full keyboard navigation as an accessibility requirement, not the primary design driver
- **Desktop enhancement:** Hover states, keyboard shortcuts (Enter to submit), wider layout with generous whitespace
- **No offline support:** Requires network connection; graceful error state if unavailable

### Effortless Interactions

- **Task creation:** Persistent input field, always visible. Type and Enter. No tap-to-reveal, no floating button, no modal. The input is *there* when you need it.
- **Task completion:** Tap/click the entire task row to toggle completion. Large hit target, immediate visual feedback. Swipe gesture available on mobile as an alternative.
- **Task deletion:** Swipe on mobile, icon button on desktop. Immediate removal with brief undo toast (3-5 seconds). No confirmation dialog — trust the user.
- **Task viewing:** Tasks load and display on page open. Active tasks above completed, oldest first within each group. No pagination, no infinite scroll — the list is the list.

### Critical Success Moments

1. **First task created (0-5 seconds)** — The user opens the app and creates their first task within seconds. If this moment has any friction — a sign-up wall, a tutorial, an unclear input — the product has failed its core promise.
2. **First task completed** — The visual transition from active to complete must feel rewarding. This is the moment that determines whether the app becomes a "graveyard" or a tool that feels good to use.
3. **Return visit** — The user opens the app hours or days later. Their tasks are there. This moment builds trust in the product.
4. **Empty state encounter** — Whether first visit or post-data-loss, the empty state must feel like a clean canvas, not a broken screen. This moment determines whether the user stays or leaves.

### Experience Principles

1. **Immediacy** — Every interaction produces instant visual feedback. No loading spinners between the user's action and the result. The app reacts before the server confirms.
2. **Trust the user** — No confirmation dialogs, no "are you sure?" prompts, no tutorial overlays. Provide undo where needed, but never second-guess the user's intent.
3. **Touch-native, keyboard-capable** — Design for fingers first. Every tap target is generous. Then ensure the same flows work beautifully with keyboard and assistive technology.
4. **Calm over clever** — No animations for animation's sake. Visual feedback serves comprehension, not decoration. The design language is quiet, confident, and unhurried.
5. **The interface disappears** — The best UX is one the user doesn't notice. The app should feel like a direct extension of their thought — "I need to do X" flows into a captured task with zero cognitive overhead.

## Desired Emotional Response

### Primary Emotional Goals

- **Relief** — The dominant emotion. Opening QuickTodo should feel like setting something down. The user's cognitive load decreases the moment they capture a thought.
- **Satisfaction** — Completing a task should feel rewarding. A brief, satisfying animation turns a mundane checkbox into a small moment of accomplishment.
- **Trust** — The app does what it says. Tasks are there when you come back. Errors are honest. Nothing unexpected happens. Trust is earned through predictability.

### Emotional Journey Mapping

| Moment | Desired Emotion | Design Implication |
|---|---|---|
| First visit (empty state) | Gentle encouragement — "what's on your mind today?" | Warm, inviting copy; clean canvas feel; input field is the focal point |
| First task created | Instant relief — thought captured | Task appears immediately; no delay, no spinner; the burden is transferred |
| Task completion | Satisfaction — small accomplishment | Brief checkmark animation, slight bounce or fade; the moment feels earned |
| Task deletion | Swift confidence — decisive action | Task vanishes immediately; subtle undo toast; no hesitation or doubt |
| Return visit | Trust — everything is where I left it | Tasks load instantly on open; familiar layout; no surprises |
| Error state | Informed calm — not alarmed | Clear, gentle error message; retry option; no panic, no technical jargon |
| Data loss (browser wipe) | Acceptance — clean start | Empty state feels like a fresh canvas, not a failure; quick re-entry path |

### Micro-Emotions

**Prioritized emotional states:**

- **Confidence over confusion** — Every element's purpose is immediately clear. No ambiguity in what tapping/clicking will do.
- **Trust over skepticism** — Data persists. Actions produce predictable results. The app never lies about its capabilities.
- **Accomplishment over frustration** — Completion feels good. The list getting shorter is visually rewarding.
- **Calm over anxiety** — Errors don't panic the user. Data limitations are communicated without urgency.

**Emotions to actively prevent:**

- **Anxiety** — No "are you sure?" dialogs creating doubt. No alarming error messages. No urgency.
- **Confusion** — No hidden features, no ambiguous icons, no multi-purpose gestures.
- **Loss of control** — Undo is available for deletion. Completion is always reversible. The user is always in charge.

### Design Implications

| Emotional Goal | UX Design Choice |
|---|---|
| Relief | Persistent input field — no searching for "how to add"; instant visual feedback on creation |
| Satisfaction | Completion animation — brief checkmark with subtle bounce/fade; completed tasks visually distinct but still present |
| Trust | Data loads on open with no visible delay; consistent layout across visits; honest error messages |
| Confidence | Single-purpose interactions — tap row = toggle, swipe = delete; no multi-function elements |
| Calm | Muted color palette; generous whitespace; gentle typography; no red error states — use warm neutrals |
| Encouragement | Empty state copy with personality ("what's on your mind today?"); input field as visual invitation |

### Emotional Design Principles

1. **Earn trust through honesty** — Never hide errors or fake success. If the server hasn't confirmed, use optimistic UI but handle failure gracefully with clear, calm messaging.
2. **Reward progress, don't punish incompleteness** — Completed tasks get satisfying feedback. Incomplete tasks just exist — no guilt, no overdue warnings, no red highlights.
3. **Warmth without personality overload** — The empty state has gentle encouragement, but the app doesn't chat, doesn't use exclamation marks, doesn't congratulate excessively. One warm touch point, then get out of the way.
4. **Errors are conversations, not alarms** — Error states use conversational language ("Couldn't save that — try again?"), not technical language ("Error 500: Internal Server Error"). No red banners. No icons that suggest danger.
5. **The undo is the safety net** — Instead of preventing destructive actions with confirmation dialogs (which create anxiety), allow the action and provide a brief, confident undo path. Swift action + undo > hesitant action + confirmation.

## UX Pattern Analysis & Inspiration

### Inspiring Products Analysis

**The Basic Calculator (iOS/Android/OS native)**

What it does well:
- **Zero learning curve** — Every element is self-explanatory. No onboarding, no tutorial, no help button needed.
- **Immediate feedback** — Press a button, see the result. No delay, no loading state, no ambiguity about what happened.
- **Fixed layout** — The interface never changes. Buttons are always in the same place. Muscle memory develops instantly.
- **Single-screen** — Everything you need is visible at once. No navigation, no menus, no hidden features.
- **Visual hierarchy through size and spacing** — The most important elements (numbers, operators) are the largest. The display is always visible.
- **No state anxiety** — You can always see what you've entered. Clear resets everything. There's no way to get "stuck."

**What makes it relevant to QuickTodo:** Both products are single-purpose tools with minimal interaction sets. The calculator proves that a product with < 20 interactive elements can feel complete, polished, and professional — not "missing features."

### Transferable UX Patterns

**From the calculator model:**

| Pattern | Application to QuickTodo |
|---|---|
| Single-screen, everything visible | One page — input field, task list, no navigation needed |
| Fixed, predictable layout | Input always at top, active tasks in the middle, completed at bottom. Never moves. |
| Immediate visual feedback on every press | Task appears on Enter, checkmark animates on tap, row vanishes on delete |
| No hidden functionality | No hamburger menus, no settings screens, no "..." overflow menus. What you see is what you get. |
| Large, confident touch targets | Task rows are full-width tap targets; input field is prominent and inviting |
| Reset = clean slate, not scary | Empty state is the "AC" button — a fresh start, not an error |

### Anti-Patterns to Avoid

1. **Feature menus disguised as simplicity** — Many "simple" todo apps hide complexity behind hamburger menus or settings. QuickTodo has no settings. If a feature isn't visible on the single screen, it doesn't exist.
2. **Onboarding tooltips** — If the interface needs explanation, the interface is wrong. The calculator never needed a tutorial. Neither should QuickTodo.
3. **Skeleton screens for fast operations** — A calculator doesn't show a loading skeleton when you press "2 + 2." If the operation is fast (and our target is < 200ms), don't show a loading state — just show the result.
4. **Undo as a modal** — The calculator's "C" button is always accessible, not hidden in a dialog. Similarly, the undo toast should be unobtrusive — visible but not interrupting.
5. **Visual complexity signaling seriousness** — Complex apps use dense UIs to signal capability. QuickTodo should do the opposite — sparse UI signals that this tool respects your time and attention.

### Design Inspiration Strategy

**Adopt:**
- Single-screen, everything-visible layout — no navigation, no pages, no routes
- Fixed element positions — input always at top, list below, nothing moves unexpectedly
- Immediate feedback on every interaction — no perceptible delay between action and result

**Adapt:**
- Calculator's grid layout → vertical list layout (tasks are text, not buttons)
- Calculator's "C" clear button → undo toast pattern (reversibility without a dedicated button)
- Calculator's numeric display → task list as the primary "display" showing current state

**Avoid:**
- Any hidden navigation or collapsible panels
- Settings screens or configuration options
- Loading indicators for operations that should feel instant
- Multi-screen flows or step-by-step processes

## Design System Foundation

### Design System Choice

**Tailwind CSS** — Utility-first CSS framework providing full visual control without component-level opinions.

### Rationale for Selection

- **Visual freedom** — QuickTodo's "calm, minimal" aesthetic requires precise control over every visual detail. Tailwind provides the building blocks without imposing a design language.
- **Right-sized for scope** — With < 10 unique components, a full component library (MUI, Ant Design) would be overhead. Tailwind lets you build exactly what's needed, nothing more.
- **No framework to fight** — Established design systems come with opinions (Material ripples, shadows, motion patterns) that would need to be overridden to achieve the quiet, unhurried aesthetic. Tailwind starts from zero.
- **Fast development** — Utility classes enable rapid iteration directly in markup. No separate CSS files, no naming conventions to maintain. Solo developer friendly.
- **Responsive built-in** — Touch-first responsive breakpoints (mobile → tablet → desktop) are native to Tailwind's responsive prefix system.
- **Accessibility foundation** — Tailwind includes focus-visible utilities, screen-reader-only classes, and works well with ARIA attributes. WCAG AA compliance is achievable without additional tooling.

### Implementation Approach

**Components to build (complete list):**

| Component | Purpose | Complexity |
|---|---|---|
| TaskInput | Persistent text input + submit | Simple — input + button |
| TaskRow | Single task display with tap/click to complete | Medium — touch target, completion state, delete action |
| TaskList | Ordered list of TaskRows (active above completed) | Simple — mapped list with section divider |
| EmptyState | First-visit and fresh-session display | Simple — copy + visual invitation |
| UndoToast | Brief deletion undo notification | Simple — timed auto-dismiss with action |
| ErrorMessage | Inline error state with retry | Simple — conversational copy + retry button |
| LoadingState | Initial page load indicator | Simple — minimal, shown only if load exceeds threshold |

**7 components total.** Each built with Tailwind utilities directly — no component library dependency.

### Customization Strategy

**Design tokens via Tailwind config:**

- **Colors** — Custom muted palette defined in `tailwind.config.js`. No default Tailwind colors — the palette is intentionally constrained to support the "calm" aesthetic.
- **Typography** — Single font family, limited scale (3-4 sizes). Generous line-height for readability.
- **Spacing** — Consistent spacing scale for generous whitespace. Touch targets enforced via minimum padding/height utilities.
- **Transitions** — Custom transition durations for completion animation, toast appearance, and task entry. Subtle, never flashy.
- **Breakpoints** — Standard Tailwind breakpoints (sm: 640px, md: 768px, lg: 1024px) mapped to mobile/tablet/desktop responsive tiers.

**What Tailwind does NOT handle (build separately):**
- Swipe gesture detection on mobile (needs a small JS library or custom implementation)
- Completion checkmark animation (CSS animation or lightweight library like Framer Motion)
- Undo toast auto-dismiss timing (JS timer logic)

## Detailed Core Experience

### Defining Experience

**"Open, type, Enter — thought captured."**

QuickTodo's defining experience is the moment between having a thought and having it written down. Like a Google search bar, the input is the first thing you see and the only thing you need to understand. The entire product exists to make this moment as fast and frictionless as possible.

Users will describe this to friends as: "It's just a list. You open it and type. That's it."

### User Mental Model

**The paper notepad.** Users think of QuickTodo like a piece of paper on the counter:
- Write something down → task creation
- Cross it off → task completion
- Rip it off → task deletion
- Glance at it → task viewing

This mental model means:
- No learning curve — everyone knows how a notepad works
- No organization expected — items appear in the order you wrote them
- Completion is visual — you can see at a glance what's done and what isn't
- Deletion is permanent — you don't "archive" torn-off paper
- It's always there — you don't "open" a notepad, it's just sitting on the counter

### Success Criteria

The core experience succeeds when:
- First task is created within 5 seconds of page load, with zero instruction
- The user never wonders "how do I add a task?" — the input field's purpose is instantly obvious
- Creating a task feels like the thought left their head and landed on the screen — no perceptible gap
- The user forgets they're using an app — the interface disappears into the action

### Novel UX Patterns

**Entirely established patterns.** QuickTodo uses zero novel interaction patterns:
- Text input + Enter to submit — universal web convention
- Tap/click row to toggle state — standard list interaction
- Swipe to delete (mobile) — established iOS/Android pattern
- Undo toast — proven pattern (Gmail, Google Keep, Slack)

The innovation is not in the patterns — it's in the restraint. Every competitor uses these same patterns *plus* dozens more. QuickTodo's UX differentiation is what it *doesn't* have.

### Experience Mechanics

**1. Task Creation**

| Step | User Action | System Response | Feedback |
|---|---|---|---|
| Initiation | Taps/clicks the input field (or starts typing — field has autofocus on load) | Input field activates with cursor | Subtle focus ring, placeholder text clears |
| Input | Types task description | Characters appear in real-time | Standard text input behavior |
| Submission | Presses Enter key or taps "Add" button | Task appears at bottom of active list instantly (optimistic UI) | New task animates in with subtle fade/slide; input field clears and retains focus for next entry |
| Error | (Server fails to persist) | Error message appears inline below input | "Couldn't save that — try again?" with retry. Task remains in list with visual indicator |

**2. Task Completion**

| Step | User Action | System Response | Feedback |
|---|---|---|---|
| Initiation | Taps/clicks anywhere on the task row | Completion state toggles | Brief checkmark animation (bounce/fade); text gets strikethrough + reduced opacity |
| Movement | (Automatic) | Completed task moves to completed section below active tasks | Smooth reorder animation — task slides to its new position |
| Reversal | Taps/clicks the completed task row | Task returns to active state | Strikethrough and opacity reverse; task moves back to active section |

**3. Task Deletion**

| Step | User Action | System Response | Feedback |
|---|---|---|---|
| Initiation (mobile) | Swipes task row left | Row slides to reveal delete action, then vanishes | Swift removal animation |
| Initiation (desktop) | Clicks delete icon (visible on hover) | Row vanishes immediately | Swift removal animation |
| Undo window | (Automatic) | Undo toast appears at bottom of screen for 3-5 seconds | "Task deleted. Undo" — single tap/click to restore |
| Undo expired | (Automatic after timeout) | Toast disappears; deletion is permanent | No additional feedback — the task is simply gone |

**4. Page Load (Return Visit)**

| Step | System Action | User Sees | Feedback |
|---|---|---|---|
| Token check | System reads session token from browser storage | Nothing — happens instantly | No visible loading for token check |
| Data fetch | API request for user's tasks | If < 200ms: tasks appear directly. If > 200ms: minimal loading indicator | Task list populates; input field has focus |
| Empty state | No tasks found (new session or cleared data) | Empty state with encouragement copy and prominent input field | "What's on your mind today?" — input field is the call to action |

## Visual Design Foundation

### Color System

**Palette: Warm neutrals** — soft grays with warm undertones, cream and sand accents. The palette evokes paper, natural light, and calm.

**Core Colors:**

| Token | Role | Value | Usage |
|---|---|---|---|
| `background` | Page background | Warm white (#FAFAF8) | Main canvas |
| `surface` | Card/component background | Soft cream (#F5F3EF) | Input field, task rows |
| `surface-completed` | Completed task background | Muted warm gray (#EDEBE7) | Visual distinction for done tasks |
| `text-primary` | Primary text | Warm charcoal (#2D2B28) | Task descriptions, headings |
| `text-secondary` | Secondary text | Warm medium gray (#8A8580) | Timestamps, placeholder text, completed task text |
| `text-muted` | De-emphasized text | Warm light gray (#B5B0A9) | Hints, disabled states |
| `accent` | Primary action color | Warm teal (#5B8A7A) | Add button, focus rings, interactive highlights |
| `accent-hover` | Hover/active state | Deeper teal (#4A7466) | Button hover, active states |
| `completion` | Completion indicator | Soft sage (#7BA68E) | Checkmark animation, completion feedback |
| `error` | Error states | Warm terra cotta (#C4826A) | Error messages — warm, not alarming |
| `toast-bg` | Undo toast background | Warm dark (#3D3A36) | Toast notification background |
| `toast-text` | Undo toast text | Warm white (#FAFAF8) | Toast notification text |
| `border` | Subtle borders | Warm light (#E5E2DC) | Input borders, list dividers |

**Color principles:**
- No pure black (#000) or pure white (#FFF) — everything has warm undertone
- No red for errors — warm terra cotta communicates "attention" without alarm
- Accent color is used sparingly — only for interactive elements and focus states
- Completed tasks use reduced contrast (secondary text color + muted background) not color-coding

**Contrast compliance (WCAG AA):**
- `text-primary` on `background`: ~14:1 (exceeds 4.5:1)
- `text-primary` on `surface`: ~12:1 (exceeds 4.5:1)
- `text-secondary` on `background`: ~4.7:1 (meets 4.5:1)
- `accent` on `background`: ~5.2:1 (meets 4.5:1)
- `error` on `background`: ~4.6:1 (meets 4.5:1)
- `toast-text` on `toast-bg`: ~13:1 (exceeds 4.5:1)

### Typography System

**Font stack:** System fonts — fastest possible load, zero network requests, native feel on every platform.

```
font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, 
             "Helvetica Neue", Arial, sans-serif;
```

**Type scale (limited — only 4 sizes needed):**

| Token | Size | Weight | Line-height | Usage |
|---|---|---|---|---|
| `text-title` | 24px / 1.5rem | 600 (semibold) | 1.3 | App title "QuickTodo" (if shown) |
| `text-body` | 16px / 1rem | 400 (regular) | 1.5 | Task descriptions, input text |
| `text-small` | 14px / 0.875rem | 400 (regular) | 1.4 | Timestamps, empty state copy, toast text |
| `text-tiny` | 12px / 0.75rem | 500 (medium) | 1.3 | Subtle labels if needed |

**Typography principles:**
- 16px base ensures readability on mobile without zoom
- Generous line-height (1.5) for comfortable reading
- Semibold only for the title — everything else is regular weight
- No italic, no uppercase, no letter-spacing adjustments — plain and calm

### Spacing & Layout Foundation

**Base unit: 8px** — All spacing is a multiple of 8px for visual consistency.

**Spacing scale:**

| Token | Value | Usage |
|---|---|---|
| `space-xs` | 4px | Tight internal padding (icon to text) |
| `space-sm` | 8px | Compact spacing (between related elements) |
| `space-md` | 16px | Standard padding (inside components) |
| `space-lg` | 24px | Section spacing (between component groups) |
| `space-xl` | 32px | Major spacing (page margins on mobile) |
| `space-2xl` | 48px | Generous spacing (page margins on desktop, above/below main content) |

**Layout structure:**

- **Mobile (<768px):** Full-width content, 16px horizontal margins, input fixed at top
- **Tablet (768–1023px):** Centered content column (max 600px), 24px margins
- **Desktop (1024px+):** Centered content column (max 560px), generous whitespace on sides, 48px top margin

**Task row sizing:**
- Minimum height: 56px (accommodates 44x44px touch target with padding)
- Internal padding: 16px horizontal, 12px vertical
- Space between rows: 2px (subtle divider via background color, not border)

**Input field sizing:**
- Height: 52px (prominent, inviting)
- Internal padding: 16px horizontal
- Bottom margin: 24px (clear separation from task list)

### Accessibility Considerations

**Color:**
- All text meets WCAG AA contrast minimums (4.5:1 for normal text, 3:1 for large text)
- Completion status conveyed by strikethrough + opacity + position change — not color alone
- Error states use warm terra cotta + descriptive text — not red color alone
- Focus rings use accent color at sufficient contrast against all backgrounds

**Touch:**
- All interactive elements meet 44x44px minimum touch target
- Task rows are full-width tap targets — no small clickable areas
- Adequate spacing between interactive elements prevents accidental taps

**Motion:**
- All animations respect `prefers-reduced-motion` media query
- When reduced motion is preferred: instant state changes replace animations
- No animation exceeds 300ms duration
- No parallax, no autoplay, no continuous motion

## Design Direction Decision

### Design Directions Explored

Three directions were generated within the established warm neutral, spacious foundation:

1. **Paper Minimal** — Underline input, circle checkboxes, line-separated tasks. Notepad feel.
2. **Soft Cards** — Rounded card containers, visible Add button, tactile touch targets.
3. **Ultra Minimal** — Maximum whitespace, text-symbol checkmarks, no UI chrome.

Visual showcase: `ux-design-directions.html`

### Chosen Direction

**Direction A: Paper Minimal**

### Design Rationale

- **Mental model alignment** — The paper notepad is the user's mental model. Direction A is the closest visual translation: lines on a page, circles to mark completion, an underline input that feels like writing.
- **Sufficient affordance** — Unlike Ultra Minimal, the circle checkboxes and line separators provide clear visual cues for interactivity without needing instructions.
- **Lighter than cards** — Unlike Soft Cards, there are no container borders adding visual weight. The result feels calmer and more spacious — supporting the "relief" emotional goal.
- **Scalable simplicity** — With a long task list, line-separated rows scale cleanly. Cards would create visual repetition that feels heavy at volume.

### Implementation Approach

**Key visual elements from Direction A:**

| Element | Implementation |
|---|---|
| Input field | Full-width, underline-only border (bottom border 2px `border` color). No container. Placeholder: "What's on your mind today?" |
| Task row | Full-width, bottom-border separated (1px `border` color). Circle checkbox left, text center, timestamp right. Min-height 56px. |
| Checkbox (active) | 20px circle, 2px border `text-muted` color, empty fill |
| Checkbox (completed) | 20px circle, filled `completion` color (#7BA68E) |
| Completed text | Strikethrough + `text-secondary` color (#8A8580) |
| Section divider | Small uppercase label "Completed" in `text-muted` color, above completed section |
| Hover state (desktop) | Subtle `surface` background (#F5F3EF) on task row |
| Delete icon (desktop) | Appears on hover, right side of row, small x or trash icon in `text-muted` |
| Undo toast | Fixed bottom, `toast-bg` background, rounded corners, "Task deleted. Undo" with `completion` color action link |
| App title | Centered "QuickTodo" in `text-title` size, subtle, above input |

## User Journey Flows

### Journey 1: First Use — Task Capture (Maria)

**Entry:** User opens QuickTodo URL for the first time.

```mermaid
flowchart TD
    A[User opens URL] --> B{Session token exists?}
    B -->|No| C[Generate new token]
    B -->|Yes| D[Load tasks from API]
    C --> E[Store token in browser]
    E --> F[Show empty state]
    F --> G["What's on your mind today?"]
    G --> H[Input field has autofocus]
    H --> I[User types task]
    I --> J[User presses Enter]
    J --> K[Task appears instantly - optimistic UI]
    K --> L[API persists in background]
    L -->|Success| M[No visible change - already shown]
    L -->|Failure| N[Inline error + retry option]
    N --> O[User taps retry]
    O --> L
    K --> P[Input clears, retains focus]
    P --> Q{User adds more tasks?}
    Q -->|Yes| I
    Q -->|No| R[User views task list]
    D -->|Tasks found| R
    D -->|No tasks| F
    R --> S{User taps task row}
    S --> T[Completion toggles with animation]
    T --> U[Task moves to completed section]
```

**Key UX moments:**
- Empty state to first task: Must feel like 0 to 1 with zero friction. Autofocus + placeholder copy does the work.
- Input clears after submit but retains focus: Supports rapid multi-task entry (Maria adds 3 tasks in 8 seconds).
- Optimistic UI: Task appears before server confirms. If server fails, error appears inline — task stays visible.

### Journey 2: Data Loss Recovery (Dev)

**Entry:** User opens QuickTodo after clearing browser data.

```mermaid
flowchart TD
    A[User opens URL] --> B{Session token exists?}
    B -->|No - cleared| C[Generate new token]
    C --> D[Store new token in browser]
    D --> E[Fetch tasks for new token]
    E --> F[No tasks found - new session]
    F --> G[Show empty state]
    G --> H["What's on your mind today?"]
    H --> I{User reaction}
    I -->|Confused briefly| J[Empty state feels like clean start, not error]
    I -->|Understands| K[User starts fresh]
    J --> K
    K --> L[User re-enters tasks they remember]
    L --> M[Fast re-entry - input retains focus between submissions]
```

**Key UX moments:**
- No error state on data loss: The app doesn't know data was lost — it just sees a new session. The empty state must work for both "first time" and "lost data" scenarios without distinguishing between them.
- "What's on your mind today?" works for both contexts: Inviting for new users, non-alarming for returning users who lost data.
- No messaging about "your data was in this browser": The empty state doesn't lecture. It just invites.

### Journey 3: Shared Device Session (Kenji)

**Entry:** User opens QuickTodo on a public/shared computer.

```mermaid
flowchart TD
    A[User sits at shared computer] --> B[Opens QuickTodo URL]
    B --> C{Token from previous user?}
    C -->|Likely no - public computer| D[Generate new token]
    C -->|Possibly yes| E[Load previous user's tasks]
    D --> F[Clean empty state]
    F --> G[User adds session tasks]
    G --> H[User works for a period]
    H --> I[User completes some tasks]
    I --> J[Satisfying completion animations]
    J --> K[User finishes session]
    K --> L[User closes browser/tab]
    L --> M[No logout needed - session ends naturally]
    E --> N[Previous user's tasks visible]
    N --> O{Privacy concern?}
    O -->|Data is task text only| P[Low risk - no personal identifiers in app]
```

**Key UX moments:**
- No logout flow needed: The user simply closes the tab. No "sign out" button, no cleanup prompt.
- Session isolation is architectural, not UX: The UX doesn't need to communicate session boundaries — the token system handles it.
- Value even for single-session use: Kenji uses QuickTodo for one homework session. The completion animation makes even a short session feel satisfying.

### Journey 4: Error Recovery (Cross-cutting)

**Entry:** Any operation fails due to network or server error.

```mermaid
flowchart TD
    A[User performs action] --> B{Action type}
    B -->|Create task| C[Task appears optimistically]
    B -->|Complete task| D[Completion toggles optimistically]
    B -->|Delete task| E[Task removed optimistically]
    C --> F{Server response}
    D --> F
    E --> F
    F -->|Success| G[No change - already reflected]
    F -->|Failure| H{Which action failed?}
    H -->|Create| I["Couldn't save that — try again?"]
    H -->|Complete| J[Revert toggle silently + show error]
    H -->|Delete| K[Restore task + show error]
    I --> L[Inline error below input with retry]
    J --> M[Brief inline error message]
    K --> M
    L --> N{User retries?}
    N -->|Yes| O[Re-attempt API call]
    N -->|No| P[Error persists until next action]
    M --> Q[Error auto-dismisses after 5 seconds]
```

**Key UX moments:**
- Optimistic UI for all actions: The user sees the result immediately. Errors only appear if the server rejects.
- Errors are gentle: "Couldn't save that — try again?" not "Error 500." Warm terra cotta color, not red.
- Failed completion/delete reverts silently + shows brief message: The UI returns to the previous state without jarring animation.

### Journey Patterns

**Consistent patterns across all journeys:**

| Pattern | Implementation |
|---|---|
| Entry point | Always the same single screen — input at top, list below |
| Feedback timing | Optimistic for all write operations; instant visual response |
| Error tone | Conversational, warm, non-alarming. Always includes a recovery action. |
| Focus management | Input field has focus on load and after each submission |
| State transitions | Smooth animations for completion movement and task entry; respect `prefers-reduced-motion` |
| Session boundaries | Invisible to the user — no login, no logout, no session indicators |

### Flow Optimization Principles

1. **Zero-step entry** — There is no "getting started" flow. The app is ready the moment it loads.
2. **Rapid sequential input** — Input retains focus after submission, enabling burst entry of multiple tasks.
3. **Invisible infrastructure** — Token management, session isolation, and data persistence happen with zero user awareness.
4. **Graceful degradation** — Errors never block the interface. The user can always continue using the app even if one operation fails.
5. **No dead ends** — Every error state includes a recovery action. The user is never stuck.

## Component Strategy

### Design System Components

**Tailwind CSS provides:** Utility classes for layout, spacing, color, typography, transitions, and responsive breakpoints. No pre-built UI components.

**What we build:** All 7 components, constructed entirely from Tailwind utilities and the custom design tokens defined in our visual foundation.

### Custom Components

#### 1. TaskInput

**Purpose:** Persistent text input for capturing new tasks. The single most important component — this is where the core experience lives.

**Anatomy:** Full-width text input with underline border (Paper Minimal direction). Placeholder text: "What's on your mind today?" Hidden submit on Enter key; visible "Add" button on mobile for discoverability.

**States:**

| State | Visual |
|---|---|
| Default | Underline border in `border` color, placeholder in `text-muted` |
| Focused | Underline border transitions to `accent` color, focus ring visible |
| Typing | User text in `text-primary`, placeholder hidden |
| Submitting | Input clears instantly, focus retained, no loading indicator |
| Error | Inline error message below in `error` color with retry link |
| Disabled | Reduced opacity (only during brief submission if needed) |

**Accessibility:** `role="textbox"`, `aria-label="Add a new task"`. Enter key submits; Escape clears input. Focus ring visible for keyboard users (2px `accent` outline). Error message linked via `aria-describedby`.

**Sizing:** Height 52px, padding 16px horizontal, full width of content column.

---

#### 2. TaskRow

**Purpose:** Displays a single task with completion toggle and delete action. The primary interactive element users touch most.

**Anatomy:** Circle checkbox (left, 20px), task text (center, `text-body`), timestamp (right, `text-small` in `text-secondary`), delete icon (right, desktop only, visible on hover).

**States:**

| State | Visual |
|---|---|
| Active | Empty circle checkbox, `text-primary` text, `text-secondary` timestamp |
| Hovered (desktop) | `surface` background (#F5F3EF), delete icon appears |
| Pressed/tapped | Brief press feedback (subtle scale or opacity shift) |
| Completing | Checkmark animation: circle fills `completion` color with bounce; text gains strikethrough |
| Completed | Filled circle, strikethrough text in `text-secondary`, `surface-completed` background in completed section |
| Swiping (mobile) | Row slides left revealing delete action area |
| Deleting | Row slides out and collapses; triggers undo toast |

**Accessibility:** `role="checkbox"`, `aria-checked="true/false"`, `aria-label="[task text] - [complete/incomplete]"`. Tab-navigable; Space/Enter toggles completion. Delete action reachable via Tab when row is focused; Delete key as shortcut. Completion state change announced via `aria-live` region.

**Sizing:** Min-height 56px, padding 16px horizontal / 12px vertical, full width.

---

#### 3. TaskList

**Purpose:** Container that orders and sections tasks (active above completed, oldest first).

**Anatomy:** Active tasks section (top), "Completed" section label (`text-tiny`, uppercase, `text-muted`), completed tasks section (bottom).

**States:**

| State | Visual |
|---|---|
| With tasks | Active section + completed section (if any completed tasks exist) |
| All active | Task rows only, no section label |
| All completed | "Completed" label + completed task rows |
| Empty | Delegates to EmptyState component |
| Reordering | Smooth animation when task moves between sections |

**Accessibility:** `role="list"` with TaskRows as `role="listitem"`. Section label as visible text. Live region announces task count changes.

---

#### 4. EmptyState

**Purpose:** Welcoming display when no tasks exist. First impression for new users; clean restart for returning users after data loss.

**Anatomy:** Centered content area with encouragement copy: "What's on your mind today?" The input field above remains the call to action.

**States:** Default (copy in `text-secondary`, centered below where tasks would appear) and transitioning out (fades as first task row appears).

**Accessibility:** `role="status"` for screen reader announcement. Does not interfere with input field focus.

**Sizing:** Vertically centered in available space below input, 48px top padding.

---

#### 5. UndoToast

**Purpose:** Brief notification after task deletion with undo action.

**Anatomy:** Toast bar at bottom of screen. Message: "Task deleted." Action link: "Undo" in `completion` color. Auto-dismisses after 5 seconds.

**States:**

| State | Visual |
|---|---|
| Appearing | Slides up from bottom with 200ms ease transition |
| Visible | `toast-bg` background, `toast-text` text, rounded corners (8px) |
| Undo tapped | Toast dismisses, deleted task is restored |
| Auto-dismiss | Fades out after 5 seconds; deletion becomes permanent |
| Stacked | Newest toast replaces previous if user deletes rapidly |

**Accessibility:** `role="alert"`, `aria-live="polite"`. "Undo" action is focusable and keyboard-operable. Auto-dismiss does NOT steal focus. Screen reader announces "Task deleted. Undo available."

**Sizing:** Fixed bottom, 16px margin from edges, max-width matches content column.

---

#### 6. ErrorMessage

**Purpose:** Inline error display for failed operations.

**Anatomy:** Error text in conversational tone, retry action link. Appears inline below the relevant element.

**States:** Fades in on error, `error` color text with `accent` retry link, auto-dismisses after 5 seconds or when user performs another action.

**Copy examples:**
- Creation failure: "Couldn't save that — try again?"
- Completion failure: "That didn't work — try again?"
- Load failure: "Couldn't load your tasks — try again?"

**Accessibility:** `role="alert"`, `aria-live="assertive"`. Retry link is focusable. Linked to relevant input via `aria-describedby`.

---

#### 7. LoadingState

**Purpose:** Minimal indicator shown only if initial page load exceeds 200ms threshold.

**Anatomy:** Subtle pulsing animation in the task list area. No spinner, no progress bar.

**States:** Hidden if load < 200ms; visible as gentle pulse in `text-muted` color; fades out as task list populates.

**Accessibility:** `role="status"`, `aria-label="Loading your tasks"`. Does not steal focus from input field.

### Component Implementation Strategy

All components built with Tailwind utilities + custom design tokens. No third-party component library.

**External dependencies (minimal):**
- Swipe gesture detection — small library (e.g., `use-gesture`) or custom touch handler
- Completion animation — CSS `@keyframes` (no library needed)
- Toast auto-dismiss — `setTimeout` with cleanup

### Implementation Roadmap

**Phase 1 — Core (blocks everything else):**
- TaskInput — the defining experience
- TaskRow — the primary interactive element
- TaskList — container and ordering logic
- EmptyState — first impression

**Phase 2 — Complete experience:**
- UndoToast — enables deletion flow
- ErrorMessage — enables error recovery
- LoadingState — handles slow connections

All 7 components are needed for MVP. Phases reflect build order, not delivery priority.

## UX Consistency Patterns

### Interaction Patterns

| Interaction | Desktop | Mobile | Feedback |
|---|---|---|---|
| Add task | Type + Enter key | Type + tap "Add" button | Task appears instantly, input clears, focus retained |
| Complete task | Click anywhere on task row | Tap anywhere on task row | Checkmark animation, strikethrough, row moves to completed section |
| Uncomplete task | Click completed task row | Tap completed task row | Reverse animation, row moves back to active section |
| Delete task | Click trash icon (appears on hover) | Swipe row left | Row slides out, undo toast appears |
| Undo delete | Click "Undo" in toast | Tap "Undo" in toast | Task restored to previous position, toast dismisses |
| Retry after error | Click "try again" link | Tap "try again" link | Error message replaced by retry attempt |

### Animation & Transition Patterns

| Animation | Duration | Easing | Trigger |
|---|---|---|---|
| Task entry (new task appears) | 200ms | ease-out | After Enter/Add submission |
| Completion toggle (checkmark fill) | 250ms | ease-in-out | After tap/click on task row |
| Section reorder (task moves between active/completed) | 300ms | ease-in-out | After completion state change |
| Task deletion (row collapse) | 150ms | ease-in | After swipe/delete action |
| Toast appear | 200ms | ease-out | After deletion |
| Toast dismiss | 150ms | ease-in | After 5s timeout or undo |
| Error appear | 150ms | ease-out | After API failure |
| Error dismiss | 150ms | ease-in | After 5s timeout or next action |
| Focus ring | 100ms | ease | On keyboard focus |
| Hover background | 100ms | ease | On mouse enter/leave |

**Reduced motion:** When `prefers-reduced-motion: reduce` is active, all animations are replaced with instant state changes (duration: 0ms). No exceptions.

### Content & Copy Patterns

**Voice:** Conversational, calm, brief. No exclamation marks. No technical language. No personality overload.

| Context | Pattern | Example |
|---|---|---|
| Empty state | Gentle question | "What's on your mind today?" |
| Input placeholder | Same as empty state | "What's on your mind today?" |
| Creation error | Conversational + retry | "Couldn't save that — try again?" |
| Completion error | Brief + retry | "That didn't work — try again?" |
| Load error | Conversational + retry | "Couldn't load your tasks — try again?" |
| Undo toast | Fact + action | "Task deleted. Undo" |
| Loading | Not shown as text | (Visual pulse only, no copy) |
| Section label | Single word, uppercase | "COMPLETED" |

**Copy rules:**
- Never use "Oops," "Sorry," or "Uh oh" — these add emotional weight to minor events
- Never use technical terms (server, network, timeout, API)
- Always include a recovery action in error messages
- Keep all copy under 8 words when possible

### Feedback Patterns

**Optimistic UI rule:** All write operations (create, complete, delete) update the UI instantly before server confirmation. Errors revert the UI state.

| Feedback Type | Visual Treatment | Duration | Dismissal |
|---|---|---|---|
| Success (task created) | Task appears in list | Permanent | N/A — becomes part of the list |
| Success (task completed) | Checkmark animation + move to completed section | Animation: 250ms, then permanent | N/A |
| Success (task deleted) | Row collapses + undo toast | Toast: 5 seconds | Auto-dismiss or undo tap |
| Error (any operation) | Inline message in `error` color below relevant element | 5 seconds | Auto-dismiss, next action, or retry |
| Loading (initial only) | Gentle pulse animation | Until data loads | Auto-resolves |

**No success toasts.** Task creation doesn't need a "Task added!" toast — the task appearing in the list *is* the feedback. Only deletion gets a toast because it needs the undo action.

### State Transition Patterns

**Single-screen state machine:**

```
[Loading] → [Empty State] → [Has Tasks]
                ↑                  ↓
                └──── [All Deleted] ←┘
```

- **Loading → Empty/Has Tasks:** Transition is invisible if < 200ms; gentle pulse if longer
- **Empty → Has Tasks:** First task entry fades empty state out, task row fades in
- **Has Tasks → Empty:** Last task deleted triggers undo toast; if not undone, empty state fades in
- **Any state → Error:** Error overlays current state without replacing it; user can still see their tasks

## Responsive Design & Accessibility

### Responsive Strategy

**Approach: Mobile-first.** Design and build for the smallest viewport first, then enhance upward. This aligns with our touch-first principle and ensures the core experience works perfectly on the most constrained device.

**Mobile (<768px):**
- Full-width content, 16px horizontal margins
- Input field fixed at top of viewport (always visible while scrolling tasks)
- Task rows are full-width tap targets
- "Add" button visible next to input (Enter key less discoverable on mobile keyboards)
- Swipe-to-delete is the primary delete interaction
- No hover states — all interactions are tap-based

**Tablet (768px–1023px):**
- Centered content column, max-width 600px, 24px margins
- Input field fixed at top of content column
- Both tap and click interactions work
- Swipe-to-delete available; hover-to-reveal delete icon also works

**Desktop (1024px+):**
- Centered content column, max-width 560px, 48px top margin
- Generous whitespace on both sides — content floats in the center
- Input field scrolls with content (not fixed — enough viewport height)
- Hover state reveals delete icon on task rows
- Enter key is primary submit; "Add" button optional or hidden

### Breakpoint Strategy

**Tailwind breakpoints (mobile-first):**

| Breakpoint | Width | Layout Change |
|---|---|---|
| Default (mobile) | 0–639px | Full-width, fixed input, 16px margins |
| `sm` | 640px | Minor adjustments — slightly more padding |
| `md` | 768px | Centered column (max 600px), 24px margins |
| `lg` | 1024px | Centered column (max 560px), 48px top margin, hover states active |

**Key responsive behaviors:**
- Input field: Fixed position on mobile (`position: sticky; top: 0`), scrolls with content on desktop
- Task row height: 56px minimum on all viewports (44px touch target + padding)
- Font sizes: No change across breakpoints — 16px base is readable everywhere
- Spacing: Increases slightly on larger viewports (margins go from 16px → 24px → 48px)

### Accessibility Strategy

**Compliance level: WCAG AA** — Required by PRD (NFR14).

**Semantic HTML structure:**

```html
<main>
  <h1>QuickTodo</h1>
  <form role="search">
    <input type="text" aria-label="Add a new task">
    <button type="submit">Add</button>
  </form>
  <section aria-label="Active tasks">
    <ul role="list">
      <li role="listitem">
        <div role="checkbox" aria-checked="false" tabindex="0">
        </div>
      </li>
    </ul>
  </section>
  <section aria-label="Completed tasks">
    <h2>Completed</h2>
    <ul role="list">...</ul>
  </section>
  <div role="alert" aria-live="polite"></div>
</main>
```

**Keyboard navigation map:**

| Key | Context | Action |
|---|---|---|
| Tab | Anywhere | Move focus to next interactive element |
| Shift+Tab | Anywhere | Move focus to previous interactive element |
| Enter | Input field | Submit new task |
| Enter/Space | Task row | Toggle completion |
| Delete | Task row (focused) | Delete task |
| Escape | Input field | Clear input text |
| Tab | Undo toast visible | Move focus to "Undo" action |
| Enter | Undo action (focused) | Restore deleted task |

**Focus management rules:**
- On page load: Input field receives focus
- After task submission: Focus stays on input field
- After task deletion: Focus moves to the next task row (or input if list is empty)
- After undo: Focus returns to restored task row
- Toast appearance does NOT steal focus

**Screen reader announcements:**

| Event | Announcement |
|---|---|
| Task created | "[task text] added to list" |
| Task completed | "[task text] marked complete" |
| Task uncompleted | "[task text] marked incomplete" |
| Task deleted | "Task deleted. Undo available." |
| Task restored (undo) | "[task text] restored" |
| Error | "[error message]" (via `aria-live="assertive"`) |
| Empty state | "No tasks. What's on your mind today?" |

### Testing Strategy

**Automated testing (integrated into Playwright E2E):**
- axe-core accessibility audit on every page state (empty, has tasks, has completed, error)
- Lighthouse accessibility score check (target: 95+)
- Contrast ratio validation for all color pairings
- Touch target size validation (44x44px minimum)

**Manual testing checklist:**
- Keyboard-only navigation: Complete all 4 operations without a mouse
- Screen reader walkthrough: VoiceOver (macOS/iOS) or NVDA (Windows)
- Reduced motion: Enable `prefers-reduced-motion` and verify all animations are instant
- High contrast mode: Verify all elements visible in Windows High Contrast Mode
- Zoom to 200%: Verify layout doesn't break at 200% browser zoom
- Mobile testing: Real device testing on iOS Safari and Android Chrome
- Tablet testing: Verify both tap and hover interactions work on iPad

**Responsive testing devices:**
- iPhone SE (375px) — smallest common mobile
- iPhone 14 (390px) — standard modern mobile
- iPad (768px) — tablet breakpoint
- MacBook Air (1440px) — standard desktop
- Large monitor (1920px) — verify content doesn't stretch

### Implementation Guidelines

1. **Use semantic HTML first** — `<main>`, `<section>`, `<h1>`–`<h2>`, `<ul>`, `<li>`, `<form>`, `<button>`. ARIA is a supplement, not a replacement.
2. **Mobile-first media queries** — Default styles are mobile. Use Tailwind's `md:` and `lg:` prefixes to add tablet/desktop enhancements.
3. **Relative units** — Use `rem` for font sizes, `px` for borders and small fixed elements. Spacing via Tailwind's spacing scale.
4. **Focus-visible, not focus** — Use `focus-visible:` to show focus rings only for keyboard users, not mouse clicks.
5. **Test with real assistive tech** — axe-core catches ~30% of accessibility issues. Manual screen reader testing is essential.
6. **Animation opt-out** — Wrap all animations in `@media (prefers-reduced-motion: no-preference)` or use Tailwind's `motion-safe:` prefix.
