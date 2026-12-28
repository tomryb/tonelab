# ToneLab

Responsive web and PWA platform that helps guitarists know their gear, build setups, and create
repeatable tones.

## Foundations

- npm workspaces
- Next.js, React, and TypeScript web app
- Express and TypeScript REST API
- PostgreSQL, Prisma, and Docker Compose
- Biome, Vitest, and GitHub Actions

## Local setup

Requirements: Node.js 22+, npm 10+, and Docker Desktop.

```bash
npm install
docker compose -f infrastructure/docker/docker-compose.yml up -d
cp .env.example .env
npm run db:generate
npm run db:migrate
npm run db:seed
npm run dev
```

The web app runs on `http://localhost:3000` and the API on `http://localhost:4000`.

## Documentation

- `ToneLab_Project_v1.3.md` - product scope, architecture, implementation status, and roadmap.
- `ToneLab_Visual_Identity_v1.0.md` - visual direction and implementation status.

The repository does not maintain outdated application screenshots. Use the running app or
Storybook to review the current UI.

Available GearBook routes:

- `/gear` - searchable global gear catalog,
- `/my-gear` - private local collection,
- `GET /api/gear` and `GET /api/gear/:id` - catalog REST API,
- `GET`, `POST`, and `DELETE /api/user-gear` - local GearBook REST API.
- `GET /api/pedalboards` and `POST /api/pedalboards` - pedalboard creation and reading,
- pedalboard item, order, and settings endpoints under `/api/pedalboards/:boardId`.
- `/power` - power supply, output, and device assignment management,
- power supply and assignment endpoints under `/api/power`.
- `/tone-recipes` - searchable recipes matched to owned gear,
- `GET /api/tone-recipes` and `POST /api/tone-recipes` - recipe catalog and private recipes.
- `/presets` - preset library for model-specific control settings,
- `GET /api/presets` and `POST /api/presets` - public and private preset storage.
- `/community` - public recipes, presets, pedalboards, ratings, favorites, and comments,
- `/api/tone-assistant` - deterministic tone recommendations and feedback,
- `/api/community` - profiles, discovery, publishing, reactions, and catalog reports.

GearBook currently uses the seeded local development user. Production use requires adding
authentication and replacing the local-user lookup before enabling collection endpoints.

## Main commands

```bash
npm run dev
npm run lint
npm run typecheck
npm run test
npm run build
npm run clean
npm run dev:kill-ports
npm run ports:kill
npm run deps:check
npm run deps:update
```

`npm run ports:kill` stops only ToneLab web/API processes listening on ports `3000` and `4000`.
It also stops the Docker Compose database container. Unrelated processes using the same ports are
left untouched.

`npm run dev:kill-ports -- --dry-run` previews listeners for the default `3000` and `4000` ports.
Custom ports and ranges are supported, for example:
`npm run dev:kill-ports -- 3000,4000,5173-5182`.

## Dependency updates

```bash
npm run deps:check
npm run deps:update
```

`deps:check` reports available updates across the root, web, API, and shared workspace manifests.
`deps:update` updates those manifests and then refreshes `package-lock.json` with `npm install`.
Workspace-specific commands are also available:

- `deps:check:web` / `deps:update:web`
- `deps:check:api` / `deps:update:api`
- `deps:check:shared` / `deps:update:shared`

## Storybook

```bash
npm run storybook
npm run storybook:build
```

ToneLab exposes isolated Storybook stories for reusable components. The accessibility addon
runs WCAG checks against stories. Vitest also runs axe checks for GearCard and PowerStatus,
and the Storybook build is included in CI as the shared component library grows.

## What to do next

Current delivery priorities, in order:

1. Start Docker Desktop, run migrations and seed data, and verify the local database end to end.
2. Replace the seeded local user with real authentication and session-based authorization.
3. Replace remaining dashboard placeholders with data from the API and RTK Query.
4. Split `store/api.ts` and large React components into feature-oriented modules.
5. Complete offline synchronization with IndexedDB and a mutation queue.
6. Expand integration and E2E coverage for concurrent reordering, gear deletion, and community
   mutation errors.
7. Extend Storybook and automated WCAG coverage before any broad AI-assisted features.
8. Introduce a hosted AI assistant only after stable data, authentication, moderation, cost limits,
   and privacy rules are in place.
