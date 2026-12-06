# AutoGlass Pro

AutoGlass Pro is a portfolio project: a modern, premium marketing website for an automotive glass repair and replacement business. It uses original branding and content.

**Current phase:** Phase 0B — Project Initialization & Code Structure. Only the technical foundation exists. There is no real website UI yet.

## Technology Stack

- Next.js 16 (App Router)
- React 19
- TypeScript (strict)
- Tailwind CSS 4 (CSS-first, via `@tailwindcss/postcss`)
- ESLint 9 (`eslint-config-next`)
- pnpm

Animation, form, and email libraries are added in the phases that need them.

## Prerequisites

- Node.js 20.9 or newer
- pnpm 10

## Installation

```bash
pnpm install
```

Optional: copy the example environment file.

```bash
cp .env.example .env.local
```

## Local Development

```bash
pnpm dev
```

Open http://localhost:3000.

## Scripts

| Script           | Description                          |
| ---------------- | ------------------------------------ |
| `pnpm dev`       | Start the development server         |
| `pnpm build`     | Create a production build            |
| `pnpm start`     | Run the production build             |
| `pnpm lint`      | Run ESLint                           |
| `pnpm typecheck` | Run TypeScript without emitting files |

## Documentation

All project documents are in `docs/`:

- `01-PROJECT_BRIEF_PRD.md` — product brief and requirements
- `02-TECHNICAL_SPEC.md` — stack, architecture, conventions
- `03-IMPLEMENTATION_ROADMAP.md` — phases and deliverables
- `04-CLAUDE.md` — instructions for Claude Code
- `05-PHASE_0_ACCEPTANCE.md` — Phase 0 acceptance criteria
- `decisions/` — architecture decision records (empty for now)
