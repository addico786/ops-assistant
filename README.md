# Ops Assistant

**Turn product ideas into MVP scope, features, and next steps.**

Ops Assistant is a conversational AI app built with [Tambo](https://tambo.co) and Next.js. Describe a product idea in chat; the assistant asks clarifying questions, then generates MVP scope cards, priorities, and actionable next steps using generative UI components.

## Features

- **Branded landing** at `/` — value proposition, CTA to chat
- **Chat at `/chat`** — full Tambo experience with thread history, suggestions, and generative UI
- **Custom components** — e.g. **FeatureScopeCards** (MVP scope by priority: must / should / later)
- **Custom tools** — e.g. **generateMvpScope** (returns structured MVP features for the AI to render)
- **Anonymous persistence** — browser-scoped identity via `localStorage`; each visitor gets their own thread list (no auth, no backend)
- **Mobile-friendly** — sidebar becomes a drawer on small screens; touch-friendly controls
- **Production-ready** — API key check, metadata, no dev indicator by default

## Get started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure Tambo**

   - Copy `example.env.local` to `.env.local`
   - Add your Tambo API key from [tambo.co/dashboard](https://tambo.co/dashboard)

   ```bash
   cp example.env.local .env.local
   ```

3. **Run the app**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000). Use **Start planning** to go to the chat.

## Scripts

| Command        | Description                |
|----------------|----------------------------|
| `npm run dev`  | Start dev server (3000)    |
| `npm run build`| Production build           |
| `npm run start`| Run production server      |
| `npm run lint` | Run ESLint                 |
| `npx tambo init` | Initialize Tambo config (if needed) |

## Project structure

```
src/
├── app/
│   ├── page.tsx          # Landing: Ops Assistant hero, CTA, capability cards
│   ├── layout.tsx        # Root layout, metadata (title, description)
│   ├── globals.css       # Theme variables (light/dark)
│   └── chat/
│       └── page.tsx      # Chat UI: API key check, TamboProvider + contextKey, MessageThreadFull
├── components/
│   ├── tambo/            # Chat and generative UI
│   │   ├── message-thread-full.tsx  # Main chat shell, sidebar, suggestions, welcome copy
│   │   ├── thread-history.tsx      # Thread list, "Ops Assistant" title, clear-all
│   │   ├── feature-scope-cards.tsx # Custom: MVP scope cards (must/should/later)
│   │   ├── graph.tsx               # Charts (Recharts)
│   │   └── ...
│   └── ui/
│       └── card-data.tsx
├── lib/
│   ├── tambo.ts          # Component & tool registration (Tambo)
│   ├── client-id.ts      # Anonymous browser id (localStorage) for thread scoping
│   ├── thread-hooks.ts
│   └── utils.ts
└── services/
    ├── generate-mvp-scope.ts   # Tool: MVP feature list for FeatureScopeCards
    └── population-stats.ts     # Demo tools (country/global population)
```

## Customization

### Components and tools

- **Register components** in `src/lib/tambo.ts` (`components` array). Each needs a name, description, React component, and Zod `propsSchema`.
- **Register tools** in `src/lib/tambo.ts` (`tools` array). Each needs name, description, function, `inputSchema`, and `outputSchema` (Zod).
- The AI is guided via **Custom instructions** in the [Tambo dashboard](https://tambo.co/dashboard) (when to ask questions, call tools, render components). The first message in new conversations (e.g. the welcome line) is also controlled there—edit Custom instructions to change or remove it.

### Theming

- Edit `src/app/globals.css`: `:root` and `.dark` for colors; `--radius`, etc.
- Layout and chat use Tailwind with `bg-background`, `text-foreground`, `primary`, `muted-foreground`, etc.

### Anonymous user identity

- `src/lib/client-id.ts` creates a stable id per browser and stores it in `localStorage` under `ops-assistant.clientId`.
- The chat page passes this id as Tambo’s `contextKey` so thread list and new threads are scoped per browser. No auth or backend required.

## Tech stack

- **Next.js 15** (App Router)
- **React 19**, **TypeScript**
- **Tambo AI** (`@tambo-ai/react`, `@tambo-ai/typescript-sdk`) — generative UI, tools, threads
- **Tailwind CSS v4**, **Zod**, **Radix UI**, **Recharts**, **TipTap**, **Framer Motion**

## Docs

- [Tambo docs](https://docs.tambo.co) — concepts, components, tools, MCP
- [Tambo dashboard](https://tambo.co/dashboard) — API key, custom instructions (system prompt)
