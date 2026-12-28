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

## Authentication

The API supports email and password accounts: `POST /api/auth/signup`, `POST /api/auth/login`,
`POST /api/auth/logout`, and `GET /api/auth/session`. Passwords are stored as bcrypt hashes and
the session is a signed, `HttpOnly`, `SameSite=Lax` cookie valid for seven days. Sign-in and
sign-up are rate limited per client address.

- In development, requests without a session fall back to the seeded `local@tonelab.dev` user so
  the app works before an account exists. Set `SEED_LOCAL_USER_PASSWORD` before `npm run db:seed`
  if you also want to sign in as that user.
- In production there is no fallback: unauthenticated requests receive `401`, and the API refuses
  to start without a unique `SESSION_SECRET` of at least 32 characters.
- Sessions are stateless, so signing out clears the cookie but does not revoke a copied token
  before it expires. Server-side revocation is a follow-up if that matters for your deployment.

Production also needs HTTPS (the cookie is marked `Secure`) and, behind a reverse proxy, a
`trust proxy` setting so the rate limiter sees real client addresses.

## Main commands

```bash
npm run dev
npm run lint
npm run typecheck
npm run test
npm run test:e2e
npm run build
npm run clean
npm run dev:kill-ports
npm run ports:kill
npm run deps:check
npm run deps:update
```

`npm run test:e2e` runs Playwright with axe against the main routes in both themes. Install the
browser once with `npx playwright install chromium`.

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
2. Add server-side session revocation, password reset, and email verification to the account flow.
3. Split `store/api.ts` and large React components into feature-oriented modules.
4. Finish offline synchronization: conflict handling, idempotency keys for replayed mutations, and
   tests that exercise the Service Worker queue.
5. Expand integration and E2E coverage for concurrent reordering, gear deletion, and community
   mutation errors.
6. Introduce a hosted AI assistant only after stable data, authentication, moderation, cost limits,
   and privacy rules are in place.
