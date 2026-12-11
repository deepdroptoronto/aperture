<a id="readme-top"></a>

<div align="center">

<p align="center">
  <img src="assets/storefront/family-banner.png" width="100%" alt="Angel Armor Legacy family banner: the APERTURE, JARVIS and LEGACY V3 edition logos">
</p>

<sub><b>DEEPDROP SOFTWARE INC.</b></sub>

# ANGEL ARMOR LEGACY™

**One product family. Three editions.**

<sub><i>A software product family for memory-bounded applications.</i></sub>

[![APERTURE — Free and Open Source](https://img.shields.io/badge/APERTURE-Free_%2F_Open_Source-2878D0?style=for-the-badge&labelColor=1b5597)](#edition-1--aperture--free-and-open-source) [![JARVIS — Professional and Commercial](https://img.shields.io/badge/JARVIS-Professional_%2F_Commercial-D6A32A?style=for-the-badge&labelColor=9c7520)](#edition-2--jarvis--professional-and-commercial) [![LEGACY V3 — Premium and Enterprise](https://img.shields.io/badge/LEGACY_V3-Premium_%2F_Enterprise-8756C5?style=for-the-badge&labelColor=5f3b91)](#edition-3--legacy-v3--premium-and-enterprise)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE) [![Trademark: DeepDrop Software](https://img.shields.io/badge/Trademark-DeepDrop%20Software-blue.svg)](./TRADEMARK.md) [![Release v1.0.0](https://img.shields.io/badge/Release-v1.0.0-brightgreen.svg)](https://github.com/deepdroptoronto/aperture/releases/tag/v1.0.0) ![Node 18+](https://img.shields.io/badge/Node-18%2B-339933?logo=node.js&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white) [![CI](https://github.com/deepdroptoronto/aperture/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/deepdroptoronto/aperture/actions/workflows/ci.yml)

<p align="center">
  <a href="#edition-1--aperture--free-and-open-source"><strong>Explore the editions »</strong></a>
  &middot; <a href="#compare-the-editions">Compare</a>
  &middot; <a href="#architecture">Architecture</a>
  &middot; <a href="#quick-start">Quick start</a>
  &middot; <a href="#licence">Licence</a>
</p>

<sub><i>Open-sourced by DeepDrop Software Inc.</i></sub>

</div>

<details>
<summary><b>Contents</b></summary>

- [The family](#family)
- [APERTURE](#edition-1--aperture--free-and-open-source)
- [JARVIS](#edition-2--jarvis--professional-and-commercial)
- [LEGACY V3](#edition-3--legacy-v3--premium-and-enterprise)
- [Compare the editions](#compare-the-editions)
- [Architecture](#architecture)
- [Developer reference](#developer-reference)
- [Licence, trademark and contact](#licence)

</details>

<a id="family"></a>

## Three editions. One engine.

**Angel Armor Legacy** is the software product family of DeepDrop Software Inc. A small, stable core stays in memory; plug-in pieces (**Cassettes**) wake only when a request needs them, and cost nothing while they sleep.

All three editions share that design. They differ in licence, scale and support. **This repository is APERTURE**, the free, open-source implementation.

> *"In the legend, the Saints don armor made of divine metals to protect the world from collapse. In Node.js, your server is under siege from memory bloat. **Angel Armor** is the divine armor for your application. It is built in four tiers, each with a sacred duty. The absolute law of the armor: a plugin you never woke up costs zero bytes."*

<p align="center"><img src="assets/storefront/family-rule.svg" width="100%" alt=""></p>

<a id="edition-1--aperture--free-and-open-source"></a>

## 1 · APERTURE

<table>
  <tr>
    <td width="40%" align="center" valign="middle">
      <img src="assets/storefront/aperture-logo.png" width="220" alt="APERTURE edition logo">
    </td>
    <td valign="middle">
      <p><img src="https://img.shields.io/badge/B1-Free_%2F_Open_Source-2878D0?style=flat-square&amp;labelColor=1b5597" alt="APERTURE — Free / Open Source (B1)"></p>
      <p><b>The foundation. Blue. Free, MIT licensed, yours to run.</b></p>
    </td>
  </tr>
</table>

<p align="center"><img src="assets/storefront/rule-aperture.svg" width="100%" alt=""></p>

The complete working engine, with nothing hidden behind a licence.

- **Runtime:** Node.js 18 or newer, Express 4 and TypeScript, in one process. No API keys, no account, no network access at boot.
- **Cassette plugin system:** its own runtime, contract and manifest, with **two** demonstration cassettes (`jarvis`, `ledger`).
- **All four tiers implemented:** Platinum, Gold, Silver and Copper, covered by tests.
- **Its own benchmark and premortem**, honest and reproducible.

*Not included: the JARVIS integration kit, the JARVIS language bridge, commercial support.*

<a id="edition-2--jarvis--professional-and-commercial"></a>

## 2 · JARVIS

<table>
  <tr>
    <td width="40%" align="center" valign="middle">
      <img src="assets/storefront/jarvis-logo.png" width="220" alt="JARVIS edition logo">
    </td>
    <td valign="middle">
      <p><img src="https://img.shields.io/badge/B2-Professional_%2F_Commercial-D6A32A?style=flat-square&amp;labelColor=9c7520" alt="JARVIS — Professional / Commercial (B2)"></p>
      <p><b>The professional edition. Gold. One year, your projects, your languages.</b></p>
    </td>
  </tr>
</table>

<p align="center"><img src="assets/storefront/rule-jarvis.svg" width="100%" alt=""></p>

A separate product, not APERTURE under another name.

- **Four-cassette plugin system** of its own (company design).
- **Its own Gold and Silver kernels**, with higher capability than APERTURE's.
- **A project integration kit:** the wiring and adapters that mount Angel Armor in your project.
- **A language bridge in that kit**, so **Rust**, **Python** and other services can call the cassettes.
- **One annual subscription**, with a stated project and seat allowance.

*Kit and bridge differ: the kit is the whole package, the bridge is its non-Node part.*

> **Status.** Company product design. The JARVIS source is not in this repository, and nothing about it was inspected or tested here.

<a id="edition-3--legacy-v3--premium-and-enterprise"></a>

## 3 · LEGACY V3

<table>
  <tr>
    <td width="40%" align="center" valign="middle">
      <img src="assets/storefront/legacy-v3-logo.png" width="220" alt="LEGACY V3 edition logo">
    </td>
    <td valign="middle">
      <p><img src="https://img.shields.io/badge/B3-Premium_%2F_Enterprise-8756C5?style=flat-square&amp;labelColor=5f3b91" alt="LEGACY V3 — Premium / Enterprise (B3)"></p>
      <p><b>The complete edition. Purple. Enterprise scale, widest reach.</b></p>
    </td>
  </tr>
</table>

<p align="center"><img src="assets/storefront/rule-legacy-v3.svg" width="100%" alt=""></p>

Everything in JARVIS, built out for large organisations.

- **Enterprise cassette architecture**, on the JARVIS foundation.
- **Expanded language support**, wider than the JARVIS bridge.
- **Larger project and seat allowances** than JARVIS.
- **Its own performance evidence**, plus the kit and bridge in enterprise configuration.
- **DeepDiagnose Beta included at no extra charge** — a separate product with its own source and licence.

> **Status.** Company product design. The LEGACY V3 and DeepDiagnose source are not in this repository, and nothing about them was inspected or tested here.

<a id="compare-the-editions"></a>

## Compare the editions

One architecture. The table shows what each edition includes.

| Attribute | Editions |
|---|---|
| **Position** | **APERTURE** · Free / Open Source<br>**JARVIS** · Professional / Commercial<br>**LEGACY V3** · Premium / Enterprise |
| **Model** | **APERTURE** · Free, MIT licence<br>**JARVIS** · Annual subscription, 1 year<br>**LEGACY V3** · Annual subscription, 1 year |
| **Status** | **APERTURE** · Implemented here<br>**JARVIS** · Company design, unverified here<br>**LEGACY V3** · Company design, unverified here |
| **Cassettes** | **APERTURE** · Plugin system; two demo cassettes<br>**JARVIS** · Its own four-cassette system<br>**LEGACY V3** · Enterprise cassette architecture |
| **Kernels** | **APERTURE** · Its own Gold and Silver<br>**JARVIS** · Higher capability<br>**LEGACY V3** · Enterprise configuration |
| **Kit and bridge** | **APERTURE** · Not included<br>**JARVIS** · Included; Rust, Python and others<br>**LEGACY V3** · Included; expanded languages |
| **DeepDiagnose Beta** | **APERTURE** · No<br>**JARVIS** · Separate purchase<br>**LEGACY V3** · **Included at no extra charge** |
| **Price and allowances** | **APERTURE** · Free; no vendor-imposed project or seat limit, subject to the MIT License<br>**JARVIS** · On request<br>**LEGACY V3** · On request; larger allowances |

**No price or allowance is published here.** DeepDrop Software Inc. sets them for each customer; your written agreement states the exact figures. No checkout page exists yet. Every paid offer is for **one year**.

<a id="architecture"></a>

## Architecture

Every Node.js plugin system has the same flaw: **memory bloat**. Plugins load into RAM and stay there. Angel Armor answers with four immutable tiers. They are **engine components, not editions**, and all three editions share the design. **Four is the number of tiers, not cassettes.**

<picture>
  <source media="(max-width: 600px)" srcset="docs/architecture-mobile.svg">
  <img src="docs/architecture.svg" alt="Angel Armor four-tier diagram: client request, Platinum engine, Silver Cop admission, Gold Kernel route proof, Copper cassette, response and teardown, then the cassette lifecycle from cold to evicted">
</picture>

| Tier | Role | What it does |
|---|---|---|
| **Platinum Engine** | The immutable core | Your Express server, database and auth. Stays small and never loads plugin code directly. |
| **Gold Kernel** | The security elite | Proves the route table at boot. Refuses to start if a route is mounted outside the manifest. |
| **Silver Cop** | The traffic manager | Reads RSS, sheds traffic *before* body parsing, caps client slots and rate, triggers LIFO teardown. |
| **Copper Workers** | The business logic | The cassettes. Wake, work, sleep. No tracking code. |

The full mapping, including what each tier is forbidden to do, is in [ARCHITECTURE.md](./ARCHITECTURE.md).

---

<a id="developer-reference"></a>

## Developer reference

The rest of this page is the working documentation for APERTURE: how to run it, extend it and measure it.

### Cassettes are plugins

The core (`src/`) is the player: routing, memory budget, shedding. It never changes. The cassettes (`src/cassettes/`, declared in `src/cassettes.ts`) are the tapes: business logic that loads on first use and stops costing memory when it sleeps. The UI (`packages/angel-armor-ui/`) is a cassette too.

Add or remove cassettes without rebuilding the core. The separation is enforced: a cassette receives a payload, never the Express app, and the UI package imports nothing from `src/`.

The `jarvis` cassette shipped here is a **demonstration**: deterministic string assembly, no model calls, no network, no credentials. It is **not** the JARVIS edition. It was renamed from `harvey`; `POST /cassettes/harvey/draft` still works as a deprecated alias and answers with `"cassette": "jarvis"`.

**Aperture Vault.** The production Harvey used in Aperture Vault is not in this repository and is **not** covered by the MIT License. It needs a commercial licence from DeepDrop Software Inc. Do not treat the demonstration cassette as the product, and do not assume that the Enterprise Harvey comes from this source tree.

### What is actually enforced

| Promise | Mechanism | Covered by |
|---|---|---|
| A plugin you never woke costs zero bytes | Cassette modules are only `require`d on first invocation | `tests/copper.test.ts`, `tests/engine.test.ts` |
| Sleeping reclaims the module | The `require.cache` entry is deleted after teardown | `tests/copper.test.ts` |
| `teardown()` runs exactly once | `WeakMap<instance, Promise>` guard, shared by concurrent sleeps | `tests/copper.test.ts` |
| Teardown is LIFO | The activation stack is walked in reverse | `tests/copper.test.ts`, `tests/silver.test.ts` |
| Shedding happens before body parsing | The Silver Cop is mounted above `express.json()` | `tests/silver.test.ts` |
| Rogue routes cannot boot | The Gold Kernel proves the live router against the manifest, including handler ownership | `tests/boot.test.ts` |

`GET /health` is public. `GET /stats` and `GET /__aperture/proof` need `Authorization: Bearer $APERTURE_ADMIN_TOKEN`, else 404. Everything else must be declared in the manifest or boot is refused.

### Quick start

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

### Writing a cassette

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

### Configuration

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

### The UI cassette

[packages/angel-armor-ui](./packages/angel-armor-ui) ships as `@deepdrop/angel-armor-ui`: a portable React package with no database, no network calls and no imports from this engine. React and ReactDOM are its only peers. `npm run export:ui` writes `dist/angel-armor-ui-1.0.0.tar.gz`. Components: `Mascot` (idle, walk, celebrate), `WatchPager` (scroll-snap pager) and `MoneyRain` (canvas overlay).

### Tests and benchmarks

```bash
npm test              # build, then 53 tests across 8 files
npm run bench:flood   # 6,000-request flood, separate process
```

CI runs install, audit, build, tests, the controlled benchmark and the UI checks on Node 22 and 24.

On the 2 vCPU / 3.8 GiB dev VM (Node 26), 6,000 requests, 100 clients, cap 8: **1,298 admitted, 4,702 shed (78.4%)**, peak in-flight 8, RSS 67.0 to 80.9 MiB. A second run: 1,212 admitted, 4,788 shed, 79.8%. Hardware and raw output: [benchmarks/README.md](./benchmarks/README.md). APERTURE numbers only.

<a id="premortem"></a>

### Premortem — what can go wrong

A premortem asks: *if this fails, why?* This is the honest list for APERTURE, kept in full.

**Risk exposure of the free edition.** No licence fee, no renewal date, no seat count, no vendor dependency. You hold the source, and the MIT licence lets you change it or leave. The limits below are properties of the design, not defects that a paid edition hides.

- **Reclaim is GC-dependent.** Deleting the module from `require.cache` removes the gateway's last reference; the V8 heap decides when to hand the pages back. The tests assert eviction, not an instantaneous RSS drop.
- **RSS is process-wide.** The budget includes V8 heap growth and buffers of requests already in flight. It is a load-shedding signal, not per-cassette accounting.
- **Cassettes are trusted code.** The proof stops route injection and backdoor mounts; it is not a sandbox. A cassette can still `require('node:child_process')` like any dependency can. Run untrusted plugins in a separate process.
- **Express 4 only.** The proof reads Express 4's router shape and refuses to guess at another major.
- **Single process.** The budget and cap are per instance; a cluster multiplies them.

### Project layout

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

<p align="right"><sub><a href="#readme-top">Back to top ↑</a></sub></p>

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

<p align="right"><sub><a href="#readme-top">Back to top ↑</a></sub></p>

<p align="center"><img src="assets/storefront/family-rule.svg" width="100%" alt=""></p>

<p align="center"><sub><b>Angel Armor Legacy™</b> · DeepDrop Software Inc. · APERTURE · JARVIS · LEGACY V3</sub></p>
