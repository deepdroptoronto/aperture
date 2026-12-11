# Editions and capabilities

Angel Armor Legacy has three commercial editions. This page states what this
repository actually contains, what is unverified, and what is only planned.

The four **engine tiers** (Platinum, Gold, Silver, Copper) are internal
components of the engine. They are not editions. See
[ARCHITECTURE.md](../ARCHITECTURE.md).

## The three editions

| Edition | Category | Licence | In this repository |
|---|---|---|---|
| **APERTURE** | Free / Open Source Edition | MIT (code) + separate trademark notice | **Yes** — this repository |
| **JARVIS** | Professional / Commercial Edition | Commercial, from DeepDrop Software Inc. | No |
| **LEGACY V3** | Premium / Enterprise Edition | Commercial, from DeepDrop Software Inc. | No |

The edition names and categories are fixed. The third edition is **LEGACY V3**;
it is not "Angel Armor Legacy V3".

## Capability matrix

`Implemented` means the behaviour exists in this repository and is covered by a
test. `Unverified` means the company states it, but no code or document here
supports it. `Planned` means it does not exist yet.

| Capability | APERTURE | JARVIS | LEGACY V3 | Status |
|---|---|---|---|---|
| Lazy cassette loading (cold costs zero bytes) | Yes | — | — | Implemented, `tests/copper.test.ts` |
| Module cache eviction on sleep | Yes | — | — | Implemented, `tests/copper.test.ts` |
| Exactly-once, LIFO teardown | Yes | — | — | Implemented, `tests/copper.test.ts` |
| Boot-time route proof against the manifest | Yes | — | — | Implemented, `tests/boot.test.ts` |
| RSS budget shedding before body parsing | Yes | — | — | Implemented, `tests/silver.test.ts` |
| Global concurrency cap | Yes | — | — | Implemented, `tests/silver.test.ts` |
| Per-client slot and rate fairness | Yes | — | — | Implemented, `tests/fairness.test.ts` |
| Admin token on `/stats` and `/__aperture/proof` | Yes | — | — | Implemented, `tests/security.test.ts` |
| Portable React UI cassette | Yes | — | — | Implemented, `packages/angel-armor-ui` |
| Offline JARVIS demo cassette | Yes (demo) | — | — | Implemented, `tests/jarvis.test.ts` |
| Commercial support and terms | No | Unverified | Unverified | Company statement only |
| Production AI / model calls | No | Unverified | Unverified | Not in this repository |
| Enterprise deployment, SLAs, service levels | No | No | Unverified | Not in this repository |
| Entitlement or licence-key enforcement | No | No | No | Planned; no code exists |

## What the code enforces

`src/editions.ts` records the three editions and their availability. The engine
accepts an `edition` option and refuses to start for an edition this repository
cannot build:

```ts
createAperture({ manifest, edition: 'jarvis' });
// EditionUnavailableError: Edition "JARVIS" is a commercial edition of
// DeepDrop Software Inc. and is not part of this repository.
```

That is the whole edition boundary today. There is no feature flag, licence key
or entitlement check, because no such capability is implemented. Do not describe
one as if it exists.

## The JARVIS demo cassette

`src/cassettes/jarvis.ts` is a **demonstration cassette**. It builds a sales
draft from strings: no model call, no API key, no network request. It shows the
Copper lifecycle (wake, work, sleep) and nothing more.

It is not the JARVIS edition. The edition is a commercial product of DeepDrop
Software Inc.; the cassette is a demo that ships with APERTURE.

The cassette was previously named `harvey`. The rename is complete:

- module: `src/cassettes/jarvis.ts` (`src/cassettes/harvey.ts` is a deprecated re-export)
- cassette name: `jarvis`
- route: `POST /cassettes/jarvis/draft`
- deprecated alias still served: `POST /cassettes/harvey/draft`

Both routes answer with `{ "cassette": "jarvis", ... }`. The alias exists so an
existing client keeps working; remove it in a later major release.
