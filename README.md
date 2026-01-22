# Monorepo

A Turborepo monorepo with TanStack Start, oRPC, Better Auth, and shared tooling packages.

## Structure

```
monorepo/
├── apps/
│   └── web/              # TanStack Start application
├── packages/
│   ├── orpc/             # oRPC router and utilities
│   ├── better-auth/      # Better Auth configuration
│   ├── tailwind/         # Tailwind CSS configuration
│   └── biomejs/          # BiomeJS linting and formatting
├── turbo.json            # Turborepo configuration
├── pnpm-workspace.yaml   # pnpm workspace configuration
└── package.json          # Root package.json
```

## Getting Started

### Prerequisites

- Node.js >= 18
- pnpm >= 9.15.0

### Installation

Install dependencies:

```bash
pnpm install
```

### Development

Run the development server:

```bash
pnpm dev
```

This will start the TanStack Start app at `http://localhost:3000`

### Building

Build all packages:

```bash
pnpm build
```

### Code Quality

Lint all packages:

```bash
pnpm lint
```

Format all packages:

```bash
pnpm format
```

Type check all packages:

```bash
pnpm type-check
```

## Packages

### Apps

- **`web`** - TanStack Start application
  - Full-stack React application
  - Integrated with oRPC and Better Auth
  - Uses shadcn/ui components
  - Configured with Tailwind CSS

### Shared Packages

- **`@repo/orpc`** - oRPC router and utilities
  - Type-safe API layer
  - Reusable across multiple apps
  
- **`@repo/better-auth`** - Better Auth setup
  - Authentication configuration
  - Ready for email/password and OAuth providers
  
- **`@repo/tailwind`** - Tailwind CSS configuration
  - Shared Tailwind config with shadcn/ui theme
  - Reusable across all apps
  
- **`@repo/biomejs`** - BiomeJS linting and formatting
  - Centralized linting and formatting rules
  - Fast alternative to ESLint + Prettier

## Features

- ✅ **Turborepo** - Fast monorepo build system
- ✅ **TanStack Start** - Full-stack React framework
- ✅ **oRPC** - Type-safe RPC layer
- ✅ **Better Auth** - Modern authentication
- ✅ **Tailwind CSS** - Utility-first CSS framework
- ✅ **BiomeJS** - Fast linting and formatting
- ✅ **shadcn/ui** - Beautiful UI components
- ✅ **TypeScript** - Full type safety

## Environment Variables

Copy `.env.example` to `.env` and configure:

```bash
cp .env.example .env
```

Required variables:
- `BETTER_AUTH_URL` - Base URL for Better Auth
- `BETTER_AUTH_SECRET` - Secret key for Better Auth

## Adding New Apps

To add a new app to the monorepo:

1. Create a new directory in `apps/`
2. Add it to `pnpm-workspace.yaml` (already configured)
3. Reference shared packages using `workspace:*` protocol

## Adding New Packages

To add a new shared package:

1. Create a new directory in `packages/`
2. Add it to `pnpm-workspace.yaml` (already configured)
3. Use `workspace:*` to reference it in apps

## License

MIT
