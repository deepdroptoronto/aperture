# Developer guide

The APERTURE details that do not need to be in the README: writing a cassette,
configuration and the project layout.

Start with the [README](../README.md) for the quick start, what the engine
enforces and the premortem.

## Writing a cassette

A cassette is plain business logic: `handle`, an optional `teardown`, and a name.

```ts
// src/cassettes/jarvis.ts
import type { Cassette } from '../copper/types';

export const cassette = 'jarvis';

export interface Payload { to?: string; notes?: string }
export interface Draft { to: string; subject: string; body: string }

export function create(): Cassette<Payload, Draft> {
  const cache = new Map<string, Draft>(); // instance state is cheap to discard

  return {
    handle(payload) {
      return { to: payload.to ?? 'there', subject: 'Aperture', body: payload.notes ?? '' };
    },
    teardown() {
      cache.clear();
    },
  };
}
```

Declare it in `src/cassettes.ts`. The manifest is the only place a route may be declared; a route that is not in it stops boot.

```ts
export const cassetteManifest = {
  version: 1,
  cassettes: [
    {
      name: 'jarvis',                          // must equal the module's `cassette` export
      moduleId: './cassettes/jarvis',          // resolved against the runtime root
      routes: [{ method: 'POST', path: '/cassettes/jarvis/draft' }],
    },
  ],
} as const;
```

## Configuration

Options and environment variables set the same things. Code options win when both are present.

| Option | Variable | Default | Meaning |
|---|---|---|---|
| `budgetBytes` | `APERTURE_BUDGET_BYTES` | 224 MiB | RSS above this is shed with 503 |
| `maxConcurrency` | `APERTURE_MAX_CONCURRENCY` | 64 | In-flight ceiling before shedding |
| `clientLimits` | `APERTURE_CLIENT_CONCURRENCY` / `_RATE` / `_BURST` | 16 slots, 20 req/s, burst 40 | Per-IP fairness; `0` disables |
| `trustProxy` | `APERTURE_TRUST_PROXY` | `false` | Express `trust proxy`; needed for `X-Forwarded-For` |
| `idleMs` | — | 60 s in `npm start`; disabled in the library | Idle cassettes are torn down LIFO after this long |
| `jsonLimit` | — | `1mb` | Body limit for admitted requests |
| — | `PORT` | `3000` | Listen port |
| — | `APERTURE_ADMIN_TOKEN` | unset | Bearer token for `/stats` and `/__aperture/proof`; unset disables both |

Docker Compose reads `.env`: `cp .env.example .env`. The `npm start` path reads the shell environment. **No API keys are required.**

## Project layout

```text
src/platinum/engine.ts   wiring order: silver → core → body parser → gold
src/gold/proof.ts        router introspection + manifest proof
src/gold/kernel.ts       the only code path that mounts a cassette route
src/silver/cop.ts        RSS + concurrency shedding, LIFO teardown trigger
src/copper/loader.ts     lazy load, wake, sleep, exactly-once teardown
src/cassettes/           demo workers (jarvis, ledger)
src/cassettes.ts         the manifest: the only place a route is declared
src/editions.ts          the three editions and what this repository can build
packages/angel-armor-ui/ the UI cassette
tests/                   8 test files, 53 tests
bench/                   bench/shed.js and bench/flood.js
ARCHITECTURE.md          how the tiers fit together
docs/EDITIONS.md         editions, capability matrix, JARVIS rename
```

<p align="right"><sub><a href="../README.md">Back to the README ↑</a></sub></p>
