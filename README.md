# ARII — Portfolio Concierge

A mobile-first property-management prototype with an AI assistant (**ARII**) woven into every
workflow. Built as an investor/portfolio demo — all data is mocked, no backend.

Implemented from the Claude Design brief in [`../chats`](../chats) as a real, buildable
Vite + React app (the original handoff lives in [`../project`](../project) as a `.dc.html` bundle).

## Run it

```bash
cd app
npm install      # first time only
npm run dev      # http://localhost:5173
```

Other scripts:

```bash
npm run build    # production build → dist/
npm run preview  # serve the built version
npm run lint     # oxlint
```

Requires Node 18+. First load fetches the Instrument Serif + Schibsted Grotesk fonts from
Google Fonts; everything else is self-contained.

## What's in it

- **Three roles** — Owner / Manager / Vendor. Switching (top of Home) reshapes Home, Tasks,
  Payments, and the Properties chips. This is a demo affordance, not real RBAC.
- **Five tabs** — Home, Properties, Tasks, Payments, Community.
- **ARII assistant** — a bottom-sheet chat with keyword-matched replies that render inline
  interactive widgets (task card, rent progress bar, property health ring) plus follow-up
  suggestion chips. Try "how's rent collection?", "any overdue tasks?", "how is Cedar Row doing?".
- **The brass orb** — a living, breathing gradient presence reused across the briefing strip,
  the floating button, the vendor streak card, and every ARII reply.
- **Interactive** — task status cycling (tap a task), a 3-step new-property wizard, and a
  Settings sheet (gear icon on Home) to switch color scheme (Ink Navy / Oxblood / Plum),
  toggle "keep green for money", and set the default role. Settings persist to `localStorage`.

### The semantic color rule

Brass/gold is reserved for exactly two meanings: **ARII (intelligence)** and **gamification
(reward)**. Clay/terracotta is reserved for overdue/alert states. This holds across every
color scheme.

### The data story

A healthy portfolio with one point of tension: **Cedar Row** (health 74, 3 vacant units, 3
outstanding rents, an overdue compliance task). Every screen has something for the demo
narrative to point at.

## Structure

```
src/
  App.jsx              # state + orchestration (roles, tabs, sheets, messages)
  theme.js             # color-scheme maps + semantic tokens
  data.js              # all mock data
  reply.js             # ARII keyword -> reply + inline widget
  derive.js            # role/theme-aware view models
  icons.jsx            # SVG icon set
  components/          # AriiOrb, Ring, TabBar, AriiSheet, PropertyWizard, SettingsSheet
  screens/            # Home (+ role variants), Properties, Tasks, Payments, Community
```
