# CLAUDE.md

This file provides guidance to Claude Code when working with this repository.

## What this app is

**Ops Assistant** — A conversational AI app that turns product ideas into MVP scope, features, and next steps. Built on the Tambo AI Next.js template, with custom branding, a custom tool (`generateMvpScope`), a custom component (`FeatureScopeCards`), anonymous browser-scoped persistence, and a production-style landing + chat UX.

## Essential commands

```bash
npm run dev          # Start dev server (localhost:3000)
npm run build        # Production build
npm run start        # Production server
npm run lint         # ESLint
npm run lint:fix     # ESLint with auto-fix
npx tambo init       # Tambo CLI (if needed)
```

## Architecture

- **Next.js 15** App Router; **React 19**; **TypeScript**; **Tailwind CSS v4**; **Tambo AI** (`@tambo-ai/react`).
- **Routes**: `/` = branded landing (hero, CTA to chat). `/chat` = full chat (TamboProvider + MessageThreadFull). `/interactables` = demo page.
- **TamboProvider** is used only on the chat page (`src/app/chat/page.tsx`), not in root layout. It receives `contextKey` (anonymous client id from `src/lib/client-id.ts`) so thread list and new threads are scoped per browser.
- **Landing** (`src/app/page.tsx`): Ops Assistant header, hero, decorative idea box, “Start planning” CTA, four capability cards. No Tambo there.
- **Anonymous persistence**: `getOrCreateClientId()` in `src/lib/client-id.ts` reads/writes `localStorage["ops-assistant.clientId"]`. Chat page passes this as `contextKey` to TamboProvider after mount (short “Loading…” until clientId is set).

### Key files

| Path | Purpose |
|------|--------|
| `src/lib/tambo.ts` | Central Tambo config: `components` and `tools` arrays. |
| `src/lib/client-id.ts` | Browser-scoped id for thread scoping (no auth). |
| `src/app/chat/page.tsx` | API key check; clientId → contextKey; TamboProvider; MessageThreadFull. |
| `src/app/page.tsx` | Landing: Ops Assistant branding, CTA, cards. |
| `src/components/tambo/message-thread-full.tsx` | Chat shell: sidebar, mobile drawer, welcome copy, suggestion pills. |
| `src/components/tambo/thread-history.tsx` | Sidebar title “Ops Assistant”, thread list, Clear all. |
| `src/components/tambo/feature-scope-cards.tsx` | Custom generative component: MVP scope cards (must/should/later). |
| `src/services/generate-mvp-scope.ts` | Custom tool: returns MVP features for FeatureScopeCards. |

### Tambo patterns

- **Components**: Register in `src/lib/tambo.ts` with name, description, component, Zod `propsSchema`. AI renders them in chat.
- **Tools**: Register in `src/lib/tambo.ts` with name, description, function, `inputSchema`, `outputSchema`. AI calls them and can pass results to components.
- **AI behavior**: Configured in Tambo dashboard (Custom instructions), not in code. No system prompt in repo.
- **Do not** change Tambo internals; do not add auth/backend for this Phase 1 scope.

### When editing

1. **New generative component** — Add to `src/components/tambo/`, define Zod schema, register in `src/lib/tambo.ts` `components`.
2. **New tool** — Implement in `src/services/`, Zod in/out, register in `src/lib/tambo.ts` `tools`.
3. **Styling** — Tailwind; use theme variables (`background`, `foreground`, `primary`, `muted-foreground`, `border`, `card`).
4. **Thread/identity** — Keep `contextKey` from `getOrCreateClientId()`; no auth or server-side user store.

## Tambo AI

- Docs: https://docs.tambo.co  
- Dashboard (API key, custom instructions): https://tambo.co/dashboard  
- CLI: `npx tambo help`
