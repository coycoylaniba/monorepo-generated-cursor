# Setup Guide

This guide will help you get started with the monorepo.

## Initial Setup

1. **Install pnpm** (if not already installed):
   ```bash
   npm install -g pnpm@9.15.0
   ```

2. **Install dependencies**:
   ```bash
   pnpm install
   ```

3. **Set up environment variables**:
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and add your configuration values.

## Development

Start the development server:

```bash
pnpm dev
```

The app will be available at `http://localhost:3000`

## Project Structure

### Apps

- **`apps/web`** - Main TanStack Start application

### Packages

All packages are prefixed with `@repo/` and can be imported in any app:

- **`@repo/orpc`** - oRPC router and client
- **`@repo/better-auth`** - Better Auth configuration
- **`@repo/tailwind`** - Shared Tailwind CSS configuration
- **`@repo/biomejs`** - BiomeJS linting and formatting config

## Using Shared Packages

### oRPC

```typescript
import { appRouter, createORPCHandler } from "@repo/orpc";
import { orpcClient } from "@/api/orpc";

// Server-side: Use appRouter
// Client-side: Use orpcClient
```

### Better Auth

```typescript
import { auth } from "@repo/better-auth";
import { useSession, signIn, signOut } from "@repo/better-auth/client";
```

### Tailwind

```typescript
import baseConfig from "@repo/tailwind/config";

// Extend in your app's tailwind.config.ts
const config = {
  ...baseConfig,
  content: ["./app/**/*.{ts,tsx}"],
};
```

### BiomeJS

```json
{
  "$schema": "https://biomejs.dev/schemas/1.9.4/schema.json",
  "extends": ["@repo/biomejs"]
}
```

## Adding shadcn/ui Components

The project is configured for shadcn/ui. To add components:

1. Install the component:
   ```bash
   npx shadcn@latest add button
   ```

2. Components will be added to `apps/web/app/components/ui/`

## Building

Build all packages:

```bash
pnpm build
```

Build a specific app:

```bash
cd apps/web
pnpm build
```

## Troubleshooting

### Route Tree Not Generated

If you see errors about missing route tree:

```bash
cd apps/web
pnpm generate
```

### Type Errors

Run type checking:

```bash
pnpm type-check
```

### Linting Issues

Format and lint:

```bash
pnpm format
pnpm lint
```
