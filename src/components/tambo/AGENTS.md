# Tambo components (Ops Assistant)

This directory contains chat UI and **generative UI** components used by Ops Assistant with the Tambo AI SDK.

## Custom Ops Assistant pieces

- **FeatureScopeCards** (`feature-scope-cards.tsx`) — Renders MVP feature scope as cards grouped by priority (Must Have / Should Have / Later). Props: `title`, `features[]` with `name`, `description`, `priority`. Registered in `src/lib/tambo.ts`.
- The **generateMvpScope** tool (`src/services/generate-mvp-scope.ts`) returns data shaped for this component; the AI calls the tool then renders FeatureScopeCards.

## Other components

- **Graph** — Recharts-based charts (bar, line, pie). From Tambo template.
- **DataCard** — Clickable cards with links/summaries. From Tambo template.
- **message-thread-full.tsx**, **thread-history.tsx**, **message-input.tsx**, **message-suggestions.tsx**, etc. — Chat shell, thread list, input, suggestions (branded for Ops Assistant).

## Guidelines

- Components that the AI controls must export a **Zod schema** for props and be registered in `src/lib/tambo.ts` with `name`, `description`, `component`, `propsSchema`.
- Use Tailwind and theme variables; support dark mode where applicable.
- See [Tambo docs](https://docs.tambo.co/concepts/generative-interfaces) for generative component patterns.
