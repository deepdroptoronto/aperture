<div align="center">

<br>

# ANGEL ARMOR LEGACY™

**DeepDrop Software Inc. presents ANGEL ARMOR LEGACY**

<p align="center">
  <img src="assets/storefront/family-banner.png" width="860" alt="Angel Armor Legacy family banner: the APERTURE, JARVIS and LEGACY V3 edition logos">
</p>

*One product family. Three editions.*

*A software product family for memory-bounded applications.*

> *"In the legend, the Saints don armor made of divine metals to protect the world from collapse. In Node.js, your server is under siege from memory bloat. **Angel Armor** is the divine armor for your application. It is built in four tiers, each with a sacred duty. The absolute law of the armor: a plugin you never woke up costs zero bytes."*

*Open-sourced by DeepDrop Software Inc.*

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![Trademark: DeepDrop Software](https://img.shields.io/badge/Trademark-DeepDrop%20Software-blue.svg)](./TRADEMARK.md)
[![Release v1.0.0](https://img.shields.io/badge/Release-v1.0.0-brightgreen.svg)](https://github.com/deepdroptoronto/aperture/releases/tag/v1.0.0)
![Node 18+](https://img.shields.io/badge/Node-18%2B-339933?logo=node.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
[![CI](https://github.com/deepdroptoronto/aperture/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/deepdroptoronto/aperture/actions/workflows/ci.yml)

**Editions:** [APERTURE](#edition-1--aperture--free-and-open-source) · [JARVIS](#edition-2--jarvis--professional-and-commercial) · [LEGACY V3](#edition-3--legacy-v3--premium-and-enterprise)

<br>

</div>

---

## What is Angel Armor Legacy?

**Angel Armor Legacy** is the software product family of DeepDrop Software Inc. Every edition is built on one idea: a small, stable core stays in memory, and plug-in pieces ("Cassettes") wake only when a request needs them and cost nothing while they sleep.

Three editions share one identity and one architecture, and are sold differently. **This repository is APERTURE**, the free, open-source implementation.

<table>
  <tr>
    <td align="center" width="33%">
      <a href="#edition-1--aperture--free-and-open-source"><img src="assets/storefront/aperture-logo.png" width="150" alt="APERTURE edition logo"></a><br><br>
      <b>1. APERTURE — B1</b><br>
      <sub>Free and Open Source Edition</sub>
    </td>
    <td align="center" width="33%">
      <a href="#edition-2--jarvis--professional-and-commercial"><img src="assets/storefront/jarvis-logo.png" width="150" alt="JARVIS edition logo"></a><br><br>
      <b>2. JARVIS — B2</b><br>
      <sub>Professional and Commercial Edition</sub>
    </td>
    <td align="center" width="33%">
      <a href="#edition-3--legacy-v3--premium-and-enterprise"><img src="assets/storefront/legacy-v3-logo.png" width="150" alt="LEGACY V3 edition logo"></a><br><br>
      <b>3. LEGACY V3 — B3</b><br>
      <sub>Premium and Enterprise Edition</sub>
    </td>
  </tr>
</table>

## The three editions

<a id="edition-1--aperture--free-and-open-source"></a>

### 1. APERTURE — B1 — Free and Open Source

![APERTURE — Free / Open Source](https://img.shields.io/badge/APERTURE-Free_%2F_Open_Source-2878D0?style=flat-square&labelColor=2878D0)

> **The technical foundation of the family.** MIT licensed. Pay nothing, read everything.

- **Runtime:** Node.js 18 or newer, Express 4 and TypeScript, in one process. No API keys, no account, no network access at boot.
- **Its own cassette plugin system**, with its own runtime, contract and manifest. This repository ships **two** demonstration cassettes: `jarvis` and `ledger`.
- **Its own Gold and Silver kernels**, plus the Platinum and Copper tiers: all four are implemented here and covered by tests.
- **Its own benchmark and its own premortem**, in full at [Premortem](#premortem).

**Not included:** the JARVIS integration kit, the JARVIS language bridge, and commercial support. Within the MIT licence you may use, study, adapt and redistribute APERTURE, including in commercial work.

<a id="edition-2--jarvis--professional-and-commercial"></a>

### 2. JARVIS — B2 — Professional and Commercial

![JARVIS — Professional / Commercial](https://img.shields.io/badge/JARVIS-Professional_%2F_Commercial-D6A32A?style=flat-square&labelColor=D6A32A)

> **The professional edition, built for real projects.** One year. Your teams, your projects, your languages.

JARVIS is a separate product, not APERTURE under another name.

- **A four-cassette plugin system** (company design; not in this repository).
- **Its own Gold and Silver kernels**, with higher capability than the APERTURE kernels, plus its own Platinum and Copper tiers.
- **Its own benchmark and performance evidence.**
- **A project integration kit:** the wiring, conventions and adapters that mount Angel Armor in your project.
- **A language bridge inside that kit**, so services in **Rust**, **Python** and other supported languages can call the cassettes.
- **One annual subscription**, with a stated project and seat allowance.

**Kit and bridge are not the same thing.** The kit is the whole package; the bridge is one part of it, for non-Node services. A Node-only project can use the kit without the bridge.

> **Status.** This is the company's product design. The JARVIS source is not in this repository and nothing about it was inspected or tested here.

<a id="edition-3--legacy-v3--premium-and-enterprise"></a>

### 3. LEGACY V3 — B3 — Premium and Enterprise

![LEGACY V3 — Premium / Enterprise](https://img.shields.io/badge/LEGACY_V3-Premium_%2F_Enterprise-8756C5?style=flat-square&labelColor=8756C5)

> **The complete edition.** The JARVIS foundation, enterprise capability, the widest language support, and DeepDiagnose Beta at no extra charge.

- **Its own enterprise cassette architecture**, built on the JARVIS foundation.
- **Expanded language support**, wider than the JARVIS bridge.
- **Larger project and seat allowances** than JARVIS.
- **Its own performance evidence**, plus the integration kit and language bridge in the enterprise configuration.
- **A diagnostic cassette and package for DeepDiagnose**, included in the subscription.

| 🩺 **DeepDiagnose Beta is included at no extra charge** |
|:---|
| Every LEGACY V3 subscription includes **DeepDiagnose Beta** as a companion. It is part of the subscription, not a separate purchase. |
| DeepDiagnose is a **separate product with its own identity, source, repository and licence**. It is not merged into the APERTURE engine and not built into this repository. |

> **Status.** This is the company's product design. The LEGACY V3 and DeepDiagnose source are not in this repository and nothing about them was inspected or tested here.

### Compare the editions

| | ![APERTURE B1](https://img.shields.io/badge/APERTURE-B1-2878D0?style=flat-square&labelColor=2878D0) | ![JARVIS B2](https://img.shields.io/badge/JARVIS-B2-D6A32A?style=flat-square&labelColor=D6A32A) | ![LEGACY V3 B3](https://img.shields.io/badge/LEGACY_V3-B3-8756C5?style=flat-square&labelColor=8756C5) |
|---|---|---|---|
| **Position** | Free / Open Source | Professional / Commercial | Premium / Enterprise |
| **Model** | Free, MIT licence | Annual subscription, 1 year | Annual subscription, 1 year |
| **Status** | Implemented here | Company design, unverified here | Company design, unverified here |
| **Cassettes** | Plugin system; two demo cassettes | Its own four-cassette system | Enterprise cassette architecture |
| **Kernels** | Its own Gold and Silver | Higher capability | Enterprise configuration |
| **Kit and bridge** | Not included | Included; Rust, Python and others | Included; expanded languages |
| **DeepDiagnose Beta** | No | Separate purchase | **Included at no extra charge** |
| **Price and allowances** | Free; no vendor-imposed project or seat limit, subject to the MIT License | On request | On request; larger allowances |

**No price or allowance is published here.** DeepDrop Software Inc. sets them for each customer; your written agreement states the exact figures. No checkout page exists yet. Every paid offer is for **one year**.

---

## The four-tier armor

Every Node.js plugin system has the same flaw: **memory bloat**. Plugins load into RAM and stay there. Angel Armor answers with four immutable tiers:

| Tier | Role | What it does |
|---|---|---|
| 💎 **Platinum Engine** | The immutable core | Your Express server, database and auth. Stays small and never loads plugin code directly. |
| 🥇 **Gold Kernel** | The security elite | Proves the route table at boot. Refuses to start if a route is mounted outside the manifest. |
| 🥈 **Silver Cop** | The traffic manager | Reads RSS, sheds traffic *before* body parsing, caps client slots and rate, triggers LIFO teardown. |
| 🥉 **Copper Workers** | The business logic | The cassettes. Wake, work, sleep. No tracking code. |

These tiers are **engine components, not editions**, and all three editions share the design. **Four is the number of tiers, not cassettes.** Each tier may only do what its metal stands for; the Platinum Engine wires them in one fixed order. The full mapping, including what each tier is forbidden to do, is in [ARCHITECTURE.md](./ARCHITECTURE.md).

![Angel Armor four-tier diagram: client request, Platinum engine, Silver Cop admission, Gold Kernel route proof, Copper cassette, response and teardown, then the cassette lifecycle from cold to evicted](docs/architecture.svg)

## Cassettes are plugins

The core (`src/`) is the player: routing, memory budget, shedding. It never changes. The cassettes (`src/cassettes/`, declared in `src/cassettes.ts`) are the tapes: business logic that loads on first use and stops costing memory when it sleeps. The UI (`packages/angel-armor-ui/`) is a cassette too.

Add or remove cassettes without rebuilding the core. The separation is enforced: a cassette receives a payload, never the Express app, and the UI package imports nothing from `src/`.

The `jarvis` cassette shipped here is a **demonstration**: deterministic string assembly, no model calls, no network, no credentials. It is **not** the JARVIS edition. It was renamed from `harvey`; `POST /cassettes/harvey/draft` still works as a deprecated alias and answers with `"cassette": "jarvis"`.

## What is actually enforced

| Promise | Mechanism | Covered by |
|---|---|---|
| A plugin you never woke costs zero bytes | Cassette modules are only `require`d on first invocation | `tests/copper.test.ts`, `tests/engine.test.ts` |
| Sleeping reclaims the module | The `require.cache` entry is deleted after teardown | `tests/copper.test.ts` |
| `teardown()` runs exactly once | `WeakMap<instance, Promise>` guard, shared by concurrent sleeps | `tests/copper.test.ts` |
| Teardown is LIFO | The activation stack is walked in reverse | `tests/copper.test.ts`, `tests/silver.test.ts` |
| Shedding happens before body parsing | The Silver Cop is mounted above `express.json()` | `tests/silver.test.ts` |
| Rogue routes cannot boot | The Gold Kernel proves the live router against the manifest, including handler ownership | `tests/boot.test.ts` |

`GET /health` is public. `GET /stats` and `GET /__aperture/proof` need `Authorization: Bearer $APERTURE_ADMIN_TOKEN`, else 404. Everything else must be declared in the manifest or boot is refused.

## Quick start

```bash
npm install
npm run build
npm start
```

```bash
# Wake the demo cassette, then check that Ledger is still cold
curl -s localhost:3000/cassettes/jarvis/draft -H 'content-type: application/json' \
  -d '{"to":"dana@acme.test","company":"Acme Logistics","product":"Aperture","notes":"halving memory spend"}'
curl -s -H "Authorization: Bearer $APERTURE_ADMIN_TOKEN" localhost:3000/stats

# A second cassette loads only when used
curl -s localhost:3000/cassettes/ledger/invoices -H 'content-type: application/json' \
  -d '{"items":[{"description":"Seat","quantity":2,"unitPrice":15.5}],"taxRate":0.13}'
```

Docker: `docker compose up --build` runs `deepdrop/aperture:1.0.0` with a read-only root, no capabilities, no privilege escalation, a 256-process limit and a 512 MiB memory cap. The demo GIF is not recorded yet; it will land at `docs/demo.gif`.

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
| `idleMs` | — | disabled | Idle cassettes are torn down LIFO after this long |
| `jsonLimit` | — | `1mb` | Body limit for admitted requests |
| — | `PORT` | `3000` | Listen port |
| — | `APERTURE_ADMIN_TOKEN` | unset | Bearer token for `/stats` and `/__aperture/proof`; unset disables both |

Start from the committed template: `cp .env.example .env`. **No API keys are required.**

## The UI cassette

[packages/angel-armor-ui](./packages/angel-armor-ui) ships as `@deepdrop/angel-armor-ui`: a portable React package with no database, no network calls and no imports from this engine. React and ReactDOM are its only peers. `npm run export:ui` writes `dist/angel-armor-ui-1.0.0.tar.gz`. Components: `Mascot` (idle, walk, celebrate), `WatchPager` (scroll-snap pager) and `MoneyRain` (canvas overlay).

## Tests and benchmarks

```bash
npm test              # build, then 53 tests across 8 files
npm run bench:flood   # 6,000-request flood, separate process
```

CI runs install, audit, build, tests, the controlled benchmark and the UI checks on Node 22 and 24.

On the 2 vCPU / 3.8 GiB dev VM (Node 26), 6,000 requests, 100 clients, cap 8: **1,298 admitted, 4,702 shed (78.4%)**, peak in-flight 8, RSS 67.0 to 80.9 MiB. A second run: 1,212 admitted, 4,788 shed, 79.8%. Hardware and raw output: [benchmarks/README.md](./benchmarks/README.md). APERTURE numbers only.

<a id="premortem"></a>

## Premortem — what can go wrong

A premortem asks: *if this fails, why?* This is the honest list for APERTURE, kept in full.

**Risk exposure of the free edition.** No licence fee, no renewal date, no seat count, no vendor dependency. You hold the source, and the MIT licence lets you change it or leave. The limits below are properties of the design, not defects that a paid edition hides.

- **Reclaim is GC-dependent.** Deleting the module from `require.cache` removes the gateway's last reference; the V8 heap decides when to hand the pages back. The tests assert eviction, not an instantaneous RSS drop.
- **RSS is process-wide.** The budget includes V8 heap growth and buffers of requests already in flight. It is a load-shedding signal, not per-cassette accounting.
- **Cassettes are trusted code.** The proof stops route injection and backdoor mounts; it is not a sandbox. A cassette can still `require('node:child_process')` like any dependency can. Run untrusted plugins in a separate process.
- **Express 4 only.** The proof reads Express 4's router shape and refuses to guess at another major.
- **Single process.** The budget and cap are per instance; a cluster multiplies them.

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

---

<a id="licence"></a>

## Licence, trademark and contact

**Angel Armor Legacy** is a product family of **DeepDrop Software Inc.**: **APERTURE** (B1), **JARVIS** (B2) and **LEGACY V3** (B3).

- **Licence (APERTURE):** the code in this repository is released under the [MIT License](./LICENSE). Copyright (c) 2026 DeepDrop Software Inc.
- **Trademarks:** the names "Angel Armor", "Aperture Cassette Gateway", "DeepDrop", "Platinum Engine", "Gold Kernel", "Silver Cop" and "Copper Worker" are common-law trademarks of DeepDrop Software Inc. The MIT License does not grant trademark rights. See [TRADEMARK.md](./TRADEMARK.md).
- **Commercial editions:** JARVIS and LEGACY V3 are the commercial editions of Angel Armor Legacy. They are not in this repository and are not covered by the MIT licence. They are licensed for one year at a time.
- **DeepDiagnose:** a separate product of DeepDrop Software Inc., with its own identity, source, repository and licence. DeepDiagnose Beta is included with a LEGACY V3 annual subscription at no extra charge.

**Documentation:** [Architecture](./ARCHITECTURE.md) · [Editions](./docs/EDITIONS.md) · [Benchmarks](./benchmarks/README.md) · [UI cassette](./packages/angel-armor-ui/README.md) · [Trademark](./TRADEMARK.md) · [Licence](./LICENSE)

**Contact:** licensing, trademark permission, security reports and commercial enquiries — **deepdropsoftware@gmail.com**. Forks are welcome, under a different name and without the trademarks.

---

<p align="center"><sub><b>Angel Armor Legacy™</b> · DeepDrop Software Inc. · APERTURE · JARVIS · LEGACY V3</sub></p>
