# Wyrd — Five apps, one home

A unified studio workspace bringing **Projects**, **Clients**, **Finance**, **Hiring**, and **Sales** under one navigation shell and a single editorial design system. Built with React, TypeScript, Vite, and zero heavy UI frameworks.

## What's inside

### 1. Adaptive navigation (all 5 apps — or just 2)
- Persistent left rail grouping **One home** (`Home`, `Before client call`), **Workspace apps** (`Projects`, `Clients`, `Finance`, `Hiring`, `Sales`), and **System** (`Design System`).
- Subtle app-specific hairline accent indicators (`--ds-app-*`) keep modules distinct without turning the chrome into a rainbow.
- Breadcrumbs in the top bar + global **`⌘K` / `Ctrl+K`** quick-jump palette across apps, client briefs, and deliverables so nobody gets lost.
- **Preview role switcher** in the bottom of the sidebar demonstrates how the exact same app adapts cleanly per person:
  - **Producer (All 5):** sees Projects, Clients, Finance, Hiring, and Sales.
  - **Editor (2 apps):** scoped cleanly to **Projects** and **Clients** only — Finance, Hiring, and Sales disappear from navigation, Home metrics, the command palette, and the Client Call Brief.
  - **Account Lead (3 apps):** Clients, Finance, and Sales.

### 2. Design System (`/Design System` tab)
A living documentation page powered by the exact tokens and components used everywhere in the app:
- **Tokens:** warm paper light theme + warm charcoal dark theme, semantic ownership colours (`Waiting on us` amber, `Waiting on client` slate-blue, `Blocked/Overdue` crimson, `Healthy/Done` olive), Newsreader / Inter / JetBrains Mono type scale, and 4px-base spacing scale.
- **8 core components:**
  1. `Button` (primary, secondary, ghost, danger; sm/md/lg; disabled)
  2. `Input` / `Select` / `Textarea` (search icon, helper, error)
  3. `Table` & `TableRow` (standard, danger, selected, done, compact)
  4. `StatusTag` (shape + color paired semantic tags + app badges)
  5. `Card` (default, subtle, elevated, quote callout, interactive, tone borders)
  6. `Tabs` (underline editorial + segmented pill)
  7. `EmptyState` (default & compact with actions)
  8. `Alert` (info, warning, danger, success, dismissible)

### 3. Two screens built strictly with the Design System
- **Home — *What needs my attention today***: pulls actionable items across all enabled apps, clearly separated into **Waiting on us**, **Waiting on client**, and **Blocked**, with instant tab/app filtering, search, quick call-brief alert, and mark-done handling.
- **Before the client call**: one page pulling every relevant thread for an upcoming call (defaulting to **Bloom Skincare — in 10 minutes**).
  - **Above the fold without scrolling:** the **Last thing the client said** (exact quote, sender, role, channel, timestamp, linked IDs) and the side-by-side **Waiting on us** vs **Waiting on client** split.
  - **Below the fold:** linked deliverables (`Projects`), retainer/invoices (`Finance`), thread history (`Clients`), expansion deals (`Sales`), staffing (`Hiring`), agenda copy, and local-persisted live call notes.

### 4. Cohesive views for all five apps
Clicking `Projects`, `Clients`, `Finance`, `Hiring`, or `Sales` renders a genuine working view composed from the exact same 8 components and linked back to the Client Call Brief.

## Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Deploy

The Vite build uses `base: './'`, so it deploys cleanly to **GitHub Pages**, **Vercel**, or **Netlify**. A GitHub Pages workflow (`.github/workflows/pages.yml`) is included.
