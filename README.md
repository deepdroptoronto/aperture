<div align="center">

<br>

# ANGEL ARMOR LEGACY™

**DeepDrop Software Inc. presents ANGEL ARMOR LEGACY**

<!-- Family banner pending: place the approved file at
     assets/storefront/family-banner.png and restore this block.
<p align="center">
  <img src="assets/storefront/family-banner.png" width="860" alt="Angel Armor Legacy family banner">
</p>
-->

<p align="center">
  <sub>One product family. Three editions.</sub>
</p>

*A software product family for memory-bounded applications.*

> *"In the legend, the Saints don armor made of divine metals to protect the world from collapse. In Node.js, your server is under siege from memory bloat. **Angel Armor** is the divine armor for your application. It is built in four tiers, each with a sacred duty. The absolute law of the armor: a plugin you never woke up costs zero bytes."*

*Open-sourced by DeepDrop Software Inc. · Created by Angel.*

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

## 👑 What is Angel Armor Legacy?

**Angel Armor Legacy** is the software product family of DeepDrop Software Inc. Every edition in the family is built on the same design idea: a small, stable core that stays in memory, and plug-in pieces ("Cassettes") that wake up only when they are used and cost nothing while they sleep.

The family has three editions. Each edition has its own audience, its own positioning and its own purpose. They are editions of one product family. They are not separate products.

<table>
  <tr>
    <td align="center" width="33%">
      <a href="#edition-1--aperture--free-and-open-source"><img src="assets/storefront/aperture-logo.png" width="150" alt="APERTURE edition logo"></a><br>
      <br>
      <b>1. APERTURE — B1</b><br>
      <sub>Free and Open Source Edition</sub>
    </td>
    <td align="center" width="33%">
      <a href="#edition-2--jarvis--professional-and-commercial"><img src="assets/storefront/jarvis-logo.png" width="150" alt="JARVIS edition logo"></a><br>
      <br>
      <b>2. JARVIS — B2</b><br>
      <sub>Professional and Commercial Edition</sub>
    </td>
    <td align="center" width="33%">
      <a href="#edition-3--legacy-v3--premium-and-enterprise"><img src="assets/storefront/legacy-v3-logo.png" width="150" alt="LEGACY V3 edition logo"></a><br>
      <br>
      <b>3. LEGACY V3 — B3</b><br>
      <sub>Premium and Enterprise Edition</sub>
    </td>
  </tr>
</table>

One family, three editions: **APERTURE** opens the architecture, **JARVIS** brings it to professional customers, **LEGACY V3** takes it to the enterprise.

**This repository is APERTURE.** Everything you can read, run, test and measure in this repository is the free and open-source edition. It is the first official release: **Angel Armor v1.0.0**, the first official release of the **Aperture Cassette Gateway Pattern**, part of Angel Armor Legacy.

JARVIS and LEGACY V3 are described in the next sections at the level of the product offer. Their source is not in this repository and they are not covered by the MIT licence.

---

## 🛡️ The three editions

One company. One family. Three editions. The commercial names are **APERTURE**, **JARVIS** and **LEGACY V3**. The company also uses the short identifiers **B1**, **B2** and **B3** in its commercial documents, in this order.

Every paid edition is an **annual subscription for one year**.

### Which edition should I choose?

| If you want to… | Choose |
|---|---|
| Read the pattern, run the gateway, write your own cassettes, and pay nothing | **APERTURE** — B1 |
| Put Angel Armor into real projects, in more than one language, with a commercial relationship | **JARVIS** — B2 |
| Cover an enterprise: the widest language support, the largest allowances, and DeepDiagnose Beta | **LEGACY V3** — B3 |

<a id="edition-1--aperture--free-and-open-source"></a>

<!-- start:ed-logo-1.txt -->
<p align="center">
  <a href="#quick-start"><img src="assets/storefront/aperture-logo.png" width="150" alt="APERTURE edition logo"></a>
</p>
<!-- end:ed-logo-1.txt -->

### 1. APERTURE — B1 — Free and Open Source Edition

> **The technical foundation of the family.** Free, open source, MIT licensed. Pay nothing, read everything.

APERTURE is the free and open-source edition of Angel Armor Legacy. It is the pattern, the engine and a working reference implementation that any developer can read, run, fork and measure.

**What APERTURE is:**

- **Runtime: Node.js 18 or newer.** Express 4 and TypeScript, in one process. Nothing else is required. No API keys, no account, no network access at boot.
- **Its own four-cassette system.** A **Cassette** is a plugin: a small, self-contained worker that declares its routes and loads only when a request wakes it. APERTURE has its own cassette runtime, its own cassette contract and its own demo cassettes (`jarvis`, `ledger`).
- **Its own Gold and Silver kernels and its other cassette tiers.** The **Platinum Engine** wires the process, the **Gold Kernel** proves every route at boot, the **Silver Cop** sheds load before body parsing, and the **Copper Workers** are the cassettes themselves. All four tiers are implemented here and covered by tests.
- **Its own benchmark.** APERTURE's performance evidence comes from APERTURE's own harness (`npm run bench`, `npm run bench:flood`) and is reported in [Benchmarks](#benchmarks). It is not JARVIS evidence and not LEGACY V3 evidence.
- **Its own risk statement.** See [Premortem](#premortem) for the full, unedited list of what can go wrong in APERTURE, and for what the free edition does and does not expose you to.
- **Freedom to build.** Within the MIT licence you can use, study, adapt, fork and redistribute APERTURE, including in commercial work of your own.

**What APERTURE does not include:**

- It does not include the JARVIS **project integration kit**.
- It does not include the JARVIS **language bridge**.
- It does not include commercial support, and it is not covered by a paid agreement.

The rest of this README documents APERTURE.

<a id="edition-2--jarvis--professional-and-commercial"></a>

<!-- start:ed-logo-2.txt -->
<p align="center">
  <a href="mailto:deepdropsoftware@gmail.com?subject=JARVIS%20annual%20subscription%20offer"><img src="assets/storefront/jarvis-logo.png" width="150" alt="JARVIS edition logo"></a>
</p>
<!-- end:ed-logo-2.txt -->

### 2. JARVIS — B2 — Professional and Commercial Edition

> **The professional edition, built for real projects.** One year. Your teams, your projects, your languages.

JARVIS is the professional and commercial edition of Angel Armor Legacy. It stands between the free APERTURE edition and the premium LEGACY V3 edition. It is a separate product, not APERTURE under another name: it has its own cassette system, its own kernels, its own kit and its own commercial terms.

**What JARVIS includes:**

- **Its own four-cassette plugin system.** A complete cassette runtime, built for production projects rather than for study.
- **Its own Gold and Silver kernels, with higher capabilities than the APERTURE kernels.** The same four duties, implemented for commercial workloads.
- **Its own Platinum and Copper cassette tiers.** The full stack, at the level that professional projects need.
- **Its own benchmark and performance evidence.** JARVIS is measured with JARVIS's own harness. Those figures are separate from APERTURE's and are not reproduced here.
- **Its own project integration kit.** A kit made to plug Angel Armor into your projects: the wiring, the conventions and the adapters that a team needs to put the gateway to work.
- **A language bridge inside that kit.** The bridge lets services written in other languages talk to the cassette system, so a project does not have to be written in Node.js throughout.
- **An annual commercial subscription**, for **one year**, from DeepDrop Software Inc.
- **A stated allowance of connected projects and user seats.** The exact figures are set in your annual offer.

**Integration kit and language bridge — not the same thing:**

| | What it is | What it does |
|---|---|---|
| **Project integration kit** | The package of wiring, conventions and adapters | Tells your project how to mount, configure and call the gateway |
| **Language bridge** | One component inside that kit | Lets services in **Rust**, **Python** and other supported languages call the cassette system |

The kit is the whole; the bridge is one part of it. A project can use the kit without using the bridge, if every service is written in Node.js.

**Languages:** the bridge supports **Rust** and **Python**, and other supported languages. The exact list is confirmed with your offer.

**What you receive for the full subscription year:** the JARVIS cassette system, the Gold and Silver kernels, the Platinum and Copper tiers, the project integration kit with the language bridge, and the project and seat allowance stated in your agreement.

> **Status of this description.** The JARVIS architecture above is the company's product design for the edition. Its source is not in this repository. No JARVIS cassette, kernel, kit, bridge or benchmark has been inspected or tested as part of this repository, and nothing here should be read as a test result for JARVIS.

<a id="edition-3--legacy-v3--premium-and-enterprise"></a>

<!-- start:ed-logo-3.txt -->
<p align="center">
  <a href="mailto:deepdropsoftware@gmail.com?subject=LEGACY%20V3%20enterprise%20subscription%20offer"><img src="assets/storefront/legacy-v3-logo.png" width="150" alt="LEGACY V3 edition logo"></a>
</p>
<!-- end:ed-logo-3.txt -->

### 3. LEGACY V3 — B3 — Premium and Enterprise Edition

> **The complete edition.** The JARVIS foundation, enterprise capability, the widest language support, and DeepDiagnose Beta at no extra charge.

LEGACY V3 is the premium and enterprise edition of Angel Armor Legacy, and the highest edition in the family. It includes the JARVIS foundation and adds enterprise capability on top of it.

**What LEGACY V3 includes:**

- **Its own enterprise capabilities and cassette architecture**, built on the JARVIS foundation and extended for enterprise deployment.
- **Expanded language support**, wider than the JARVIS bridge. The exact list is confirmed with your offer.
- **A larger project allowance** than JARVIS.
- **A larger seat allowance** than JARVIS.
- **Its own relevant performance and benchmark evidence**, measured with LEGACY V3's own harness. Those figures are separate from APERTURE's and JARVIS's.
- **Its integration kit and language bridge**, in the enterprise configuration.
- **An additional diagnostic cassette and package that works with DeepDiagnose.**
- **An annual commercial subscription**, for **one year**, from DeepDrop Software Inc.

| 🩺 **DeepDiagnose Beta is included at no extra charge** |
|:---|
| Every LEGACY V3 annual subscription includes **DeepDiagnose Beta** as a companion. It is **part of the V3 subscription**, not a separate purchase and not an add-on that you buy later. |
| DeepDiagnose is a **separate product with its own identity, source, repository and licence**. It is not merged into the APERTURE engine and it is not built into this repository. |

**What you receive for the full subscription year:** the LEGACY V3 enterprise cassette architecture, the integration kit and expanded language bridge, the larger project and seat allowances stated in your agreement, the diagnostic cassette and package for DeepDiagnose, and **DeepDiagnose Beta at no extra charge**.

> **Status of this description.** The LEGACY V3 architecture above is the company's product design for the edition. Its source is not in this repository. No LEGACY V3 cassette, kit, bridge or benchmark, and no DeepDiagnose code, has been inspected or tested as part of this repository.

### Edition comparison

| | **APERTURE** — B1 | **JARVIS** — B2 | **LEGACY V3** — B3 |
|---|---|---|---|
| **Position** | Free / Open Source | Professional / Commercial | Premium / Enterprise |
| **Commercial model** | Free, MIT licence | Annual subscription | Annual subscription |
| **Runtime** | Node.js 18 or newer | Node.js, plus bridged languages | Node.js, plus expanded bridged languages |
| **Cassette system** | Its own four-cassette system | Its own four-cassette system | Enterprise cassette architecture |
| **Gold and Silver kernels** | Its own | Its own, higher capability | Enterprise configuration |
| **Platinum and Copper tiers** | Its own | Its own | Enterprise offering |
| **Integration kit** | Not included | Included | Included |
| **Language bridge** | Not included | Included — Rust, Python and other supported languages | Expanded support |
| **DeepDiagnose Beta** | Not included | Not included unless separately purchased | **Included at no extra charge** |
| **Benchmark evidence** | Its own, in this repository | Its own, separate | Its own, separate |
| **Source in this repository** | Yes | No | No |

### Commercial terms

| Commercial information | **JARVIS** | **LEGACY V3** |
|---|---|---|
| **Subscription duration** | 1 year | 1 year |
| **Annual price** | On request — see below | On request — see below |
| **Projects included** | Stated in your annual offer | Larger allowance, stated in your annual offer |
| **Seats included** | Stated in your annual offer | Larger allowance, stated in your annual offer |
| **Cassette systems** | 4 | Enterprise offering |
| **Integration kit** | Included | Included |
| **Language bridge** | Included | Expanded support |
| **DeepDiagnose Beta** | Not included unless separately purchased | **Included at no extra charge** |

> **No price or allowance is published in this repository.** DeepDrop Software Inc. sets the annual price, the project allowance and the seat allowance for each customer. Ask for the current written offer; your agreement states the exact figures. This README does not quote a price it cannot confirm.

### How to get each edition

| Edition | Where to get it |
|---|---|
| **APERTURE** — B1 | **Free, right here.** Clone this repository, run `npm install`, `npm run build`, `npm start`. MIT licensed. No sign-up and no payment. |
| **JARVIS** — B2 | **Paid annual subscription.** Write to **deepdropsoftware@gmail.com** and ask for the JARVIS offer. You receive the current annual price, the project allowance and the seat allowance in writing. |
| **LEGACY V3** — B3 | **Paid annual subscription, enterprise.** Write to **deepdropsoftware@gmail.com** and ask for the LEGACY V3 enterprise offer, including your project and seat allowances. DeepDiagnose Beta comes with it at no extra charge. |

No checkout page, payment link or download portal is published yet. This README does not imply one. Every paid offer is for **one year**.

**Why three editions:** APERTURE gives every developer the pattern and a working implementation at no cost. JARVIS gives commercial customers a professional edition and a commercial relationship with the company. LEGACY V3 gives enterprise customers the top of the family, with the widest capability and DeepDiagnose Beta included. All three share the Angel Armor Legacy identity and the same architectural idea.

---

## 🚪 Introduction to APERTURE

APERTURE is the free and open-source edition of Angel Armor Legacy, and this repository is its reference implementation. It is the **Aperture Cassette Gateway Pattern**: an Express gateway that enforces every promise below in code, and covers each promise with a test.

The sections that follow are the technical documentation of that implementation: the idea behind it, its four tiers, its Cassette philosophy, what it enforces, how to run it, and where its limits are.

---

## 📚 Documentation

- **[Architecture Deep Dive](ARCHITECTURE.md)** — how the four tiers fit together, what each one is allowed to do, and where every guarantee is enforced in code.
- **[Benchmarks](benchmarks/README.md)** — the 6,000-request flood proof: hardware, methodology, raw output, and how to reproduce it with `npm run bench:flood`.
- **[UI Cassette](packages/angel-armor-ui/README.md)** — components, props and purity guarantees of `@deepdrop/angel-armor-ui`.
- **[Editions and capabilities](docs/EDITIONS.md)** — what each edition is, what this repository implements, and what is unverified or planned.
- **[Trademark Notice](TRADEMARK.md)** — the Marks claimed by DeepDrop Software Inc. ("Angel Armor", "Aperture Cassette Gateway", "DeepDrop") and the terms for using them.
- **[Environment template](.env.example)** — every variable the server reads, with defaults.

---

## 🛡️ The Legend of the Angel Armor

Every modern Node.js plugin system (WordPress, Strapi, Fastify) suffers from the same fatal flaw: **Memory Bloat**. They load every plugin into RAM on every request. Install 200 plugins, and your server OOM-kills at 3 AM.

We fixed it. Inspired by the legendary Knights of the Zodiac, we created **Angel Armor™**. It divides your application into four immutable tiers of armor. The absolute rule of the Legacy: *A plugin you never woke up costs zero bytes.*

This repository is the working reference implementation: an Express gateway where every promise above is enforced by code and covered by a test.

### The Four-Tier Armor

| Tier | Role | What it does |
|---|---|---|
| 💎 **Platinum Engine** | The Immutable Core | Your standard Express server, DB, and Auth. It stays small and never loads plugin code directly. |
| 🥇 **Gold Kernel** | The Security Elite | Enforces boot-time route proofs. Refuses to start if a rogue plugin tries to mount a backdoor route that isn't in the manifest. |
| 🥈 **Silver Cop** | The Traffic Manager | Decoupled Express middleware. Reads RSS memory, sheds traffic *before* body parsing, caps each client's slots and request rate, and triggers LIFO teardowns. |
| 🥉 **Copper Workers** | The Business Logic | The plugins (Cassettes). Zero tracking code. Wake up → do the job → go to sleep. |

These four tiers are internal engine components. They are **not** the three commercial editions: APERTURE, JARVIS and LEGACY V3 are product editions, and the tiers are shared by the engine.

Each tier may only do what its metal stands for. The Platinum Engine wires the others in one fixed order. The Gold Kernel mounts every route and proves the finished route table before `listen()`. The Silver Cop decides which requests are admitted and never reads a body. The Copper Workers hold business logic and never touch the app or the router. The full mapping, including what each tier is forbidden to do, is in [ARCHITECTURE.md](ARCHITECTURE.md).

## 📼 Everything is a Cassette

The Angel Armor Legacy is built on a single philosophy: **Everything is a Cassette.**

- **The Core Engine** (`src/`) is the Walkman. It handles routing, memory budget, and traffic shedding. It never changes.
- **The UI Cassette** (`packages/angel-armor-ui/`) is the dashboard. It is portable, dependency-free, and can be dropped into any React project.
- **The Copper Workers** (`src/cassettes/`, registered in `src/cassettes.ts`) are the plugins. They wake up, do their job, and go to sleep.

This means you can mix and match functionality without ever rebuilding the core. The engine is stable. The Cassettes are infinite.

The separation is enforced, not only described: cassettes receive a request payload, never the Express app; the UI package imports nothing from `src/`, and the export script fails if it ever does.

---

<a id="jarvis"></a>

### ⚖️ The JARVIS demo cassette

The `jarvis` cassette shipped in this repository is a **demonstration**. It is deterministic string assembly: no model calls, no API keys, no network. It exists to show the Copper lifecycle — wake, work, sleep — and to serve as a readable example of the cassette contract.

It is **not** the JARVIS edition. JARVIS is a commercial edition of DeepDrop Software Inc. and is not in this repository. No production AI integration, model provider or credential ships here.

The cassette was renamed from `harvey` to `jarvis`. The route `POST /cassettes/jarvis/draft` is current. `POST /cassettes/harvey/draft` is still served as a deprecated alias and answers with `"cassette": "jarvis"`.

Commercial licensing, trademark permission and security enquiries: **deepdropsoftware@gmail.com**.

---

## 🔁 The Request Flow

<!-- start:arch.txt -->
<p align="center">
  <a href="docs/architecture.svg"><img src="docs/architecture.svg" width="720" alt="Angel Armor four-tier diagram: client request, Platinum engine, Silver Cop admission, Gold Kernel route proof, Copper cassette, response and teardown, then the cassette lifecycle from cold to evicted"></a>
  <br>
  <sub><i>The four tiers in wiring order, and what happens to a cassette from cold to evicted. Open the image for the full size.</i></sub>
</p>
<!-- end:arch.txt -->

```text
 ┌──────────────────────────────────────────────────────────────┐
 │  CLIENT  →  "Draft an email"                                 │
 └───────────────────────────────┬──────────────────────────────┘
                                 ▼
 ┌──────────────────────────────────────────────────────────────┐
 │  💎 PLATINUM ENGINE (Immutable Core)                         │
 └───────────────────────────────┬──────────────────────────────┘
                                 ▼
 ┌──────────────────────────────────────────────────────────────┐
 │  🥈 SILVER COP (Traffic Manager)                             │
 │     ├─ Reads RSS Memory. Budget: 224 MiB.                    │
 │     ├─ Concurrency Cap: Max 64 in-flight requests.           │
 │     └─ SHED: Drops at 503 Overloaded BEFORE body parsing.    │
 └───────────────────────────────┬──────────────────────────────┘
                                 ▼  ADMITTED
 ┌──────────────────────────────────────────────────────────────┐
 │  🥇 GOLD KERNEL (Security Router)                            │
 │     ├─ Boot-time route proof against manifest.               │
 │     └─ Refuses server boot if rogue routes are mounted.      │
 └───────────────────────────────┬──────────────────────────────┘
                                 ▼  SIGNED
 ┌──────────────────────────────────────────────────────────────┐
 │  🥉 COPPER WORKER  (e.g. JARVIS — demo cassette)            │
 │     handle(payload) → result                                 │
 └───────────────────────────────┬──────────────────────────────┘
                                 ▼
 ┌──────────────────────────────────────────────────────────────┐
 │  🥈 SILVER COP — WeakMap ensures teardown() runs exactly once│
 │     RAM reclaimed. RSS stays flat.                           │
 └──────────────────────────────────────────────────────────────┘
```

A shed request stops at the Silver Cop: its body is never buffered or parsed. An admitted request passes the Gold Kernel to the cassette named in the manifest, and the response comes back as `{ cassette, result }`.

---

<a id="enforced"></a>

## ✅ What is actually enforced

| Promise | Mechanism | Covered by |
|---|---|---|
| A plugin you never woke costs zero bytes | Cassette modules are only `require`d on first invocation | `tests/copper.test.ts`, `tests/engine.test.ts` (health checks never load plugin code) |
| Sleeping reclaims the module | `require.cache` entry is deleted after teardown | `tests/copper.test.ts` |
| `teardown()` runs exactly once | `WeakMap<instance, Promise>` guard, shared by concurrent sleeps | `tests/copper.test.ts` |
| Teardown is LIFO | Activation stack walked in reverse | `tests/copper.test.ts`, `tests/silver.test.ts` |
| Shedding happens before body parsing | Silver Cop is mounted above `express.json()` | `tests/silver.test.ts` (sheds a malformed body with 503, not 400) |
| Rogue routes cannot boot | Gold Kernel proves the live router against the manifest, including handler ownership | `tests/boot.test.ts` |

The three core routes are `GET /health`, `GET /stats` and `GET /__aperture/proof`. `/health` is public; `/stats` and `/__aperture/proof` expose internal telemetry and require `Authorization: Bearer $APERTURE_ADMIN_TOKEN`, and are **disabled (404)** when that token is unset. Everything else must be declared in the manifest or boot is refused.

---

<a id="quick-start"></a>

## 🚀 Quick start

<!-- ![Angel Armor Demo](./docs/demo.gif) -->

### Status

> 🎬 **Demo coming soon.** The screen capture isn't recorded yet — it will land at `docs/demo.gif`.

### Requirements

- Node.js 18 or newer (CI runs the suite on Node 22 and 24).
- npm.

### Install and start

```bash
npm install
npm run build
npm start
```

### Try the cassettes

```bash
# The gateway wakes JARVIS, drafts, and lets it fall idle again
curl -s localhost:3000/cassettes/jarvis/draft \
  -H 'content-type: application/json' \
  -d '{"to":"dana@acme.test","company":"Acme Logistics","product":"Aperture","notes":"halving memory spend"}'

# JARVIS is warm, Ledger is still cold
curl -s -H "Authorization: Bearer $APERTURE_ADMIN_TOKEN" localhost:3000/stats

# Money math is a second cassette, loaded only when used
curl -s localhost:3000/cassettes/ledger/invoices \
  -H 'content-type: application/json' \
  -d '{"items":[{"description":"Seat","quantity":2,"unitPrice":15.5}],"taxRate":0.13}'
```

### Run with Docker

```bash
docker compose up --build
```

The compose file runs the image `deepdrop/aperture:1.0.0` with a read-only root file system, all capabilities dropped, no privilege escalation, a 256-process limit and a 512 MiB memory limit around the 224 MiB budget.

---

## 🔌 Writing a cassette

A cassette is plain business logic. There is no router, no middleware and no tracking code — only `handle`, an optional `teardown`, and a name.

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

Declare it in `src/cassettes.ts`:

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

The kernel mounts that route, tags the handler, and proves the finished table before `listen()` is called. Cassettes never receive the Express app, so they cannot add routes the proof would have to catch.

### The manifest

The manifest is the only place a route may be declared. If a route is not in the manifest, the Gold Kernel refuses to boot.

| Field | Meaning |
|---|---|
| `version` | Manifest schema version (currently `1`) |
| `name` | Cassette name; must equal the module's `cassette` export |
| `moduleId` | Module path, resolved against `rootDir` |
| `routes` | HTTP `method` and `path` pairs the cassette may serve |

---

## ⚙️ Engine options

```ts
import { createAperture } from './platinum/engine';
import { cassetteManifest } from './cassettes';

const aperture = createAperture({
  manifest: cassetteManifest,
  budgetBytes: 224 * 1024 * 1024, // RSS ceiling
  maxConcurrency: 64,             // admitted requests
  idleMs: 60_000,                 // sleep idle cassettes
  rootDir: __dirname,             // where moduleIds resolve
  onShed: (event) => console.warn('shed', event.reason),
});
```

| Option | Default | Meaning |
|---|---|---|
| `budgetBytes` | 224 MiB | RSS above this is shed with 503 `overloaded` |
| `maxConcurrency` | 64 | In-flight requests before shedding |
| `clientLimits` | 16 slots/client, 20 req/s, burst 40 | Per-IP fairness; `false` disables it |
| `trustProxy` | `false` | Express `trust proxy`; required to read `X-Forwarded-For` behind a load balancer |
| `readRss` | `process.memoryUsage().rss` | Injectable so pressure is testable |
| `idleMs` | disabled | Idle cassettes are torn down LIFO after this long |
| `jsonLimit` | `1mb` | Body limit for admitted requests |
| `rootDir` | compiled `src/` | Base directory for cassette `moduleId`s |

### Environment variables

The server reads the variables below, documented in [`.env.example`](./.env.example). **No API keys are required**: the open-source JARVIS cassette makes no model calls and no network requests.

| Variable | Default | Meaning |
|---|---|---|
| `PORT` | `3000` | Listen port |
| `APERTURE_BUDGET_BYTES` | `234881024` (224 MiB) | RSS ceiling; above it, requests are shed with 503 |
| `APERTURE_MAX_CONCURRENCY` | `64` | In-flight ceiling; above it, requests are shed with 503 |
| `APERTURE_ADMIN_TOKEN` | unset | Bearer token for `/stats` and `/__aperture/proof`; unset disables both (404) |
| `APERTURE_CLIENT_CONCURRENCY` | `16` | Concurrent slots per client IP (`0` disables) |
| `APERTURE_CLIENT_RATE` | `20` | Sustained requests/second per client IP (`0` disables) |
| `APERTURE_CLIENT_BURST` | `40` | Burst allowance per client IP |
| `APERTURE_TRUST_PROXY` | `false` | Express `trust proxy` hop count or CIDR; `false` ignores `X-Forwarded-For` |

`.env` is git-ignored and `.env.example` is the committed template — `cp .env.example .env` to start.

---

## 📦 The Angel Armor UI

The UI layer ships as its own cassette: [packages/angel-armor-ui](packages/angel-armor-ui) is `@deepdrop/angel-armor-ui`, a portable React package with no database, no network calls and no imports from this engine. React and ReactDOM are its only peers. Full prop tables are in the [UI Cassette README](packages/angel-armor-ui/README.md).

```bash
npm install ./angel-armor-ui-1.0.0.tar.gz
npm run export:ui   # build the tarball: dist/angel-armor-ui-1.0.0.tar.gz
```

| Component | What it does |
|---|---|
| `Mascot` | Armored mascot with `idle`, `walk` and `celebrate` states; scoped CSS keyframes, reduced-motion aware |
| `WatchPager` | CSS scroll-snap pager with dots, prev/next and arrow-key navigation |
| `MoneyRain` | Canvas 2D celebration overlay, 64 bills, one frame loop, unmounts itself |

Build the distributable cassette with `npm run export:ui` — it validates the package (React-only peers, no engine imports) and writes `dist/angel-armor-ui-1.0.0.tar.gz`. The tarball includes `LICENSE` and `TRADEMARK.md`. `npm run verify:ui` typechecks the package and server-renders every component as a smoke check.

---

## 🧪 Tests

```bash
npm test   # builds, then runs the suite with node --test
```

The suite has **53 tests** across eight files:

- `tests/boot.test.ts` — route proof: rogue routes, duplicate mounts, handler ownership, missing routes, unprovable routers, manifest validation.
- `tests/silver.test.ts` — shed-before-parse, concurrency cap, LIFO reclaim under memory pressure, in-flight cassettes are spared.
- `tests/copper.test.ts` — cold = zero bytes, cache eviction, exactly-once teardown, LIFO order, single-flight wake, contract violations.
- `tests/engine.test.ts` — the full four-tier request path, cold sibling cassettes, 404/502/500 mapping, boot-time misconfiguration.
- `tests/fairness.test.ts` — per-client slot and rate fairness behind a spoofed `X-Forwarded-For`.
- `tests/security.test.ts` — admin token protection and the disabled-by-default admin routes.
- `tests/jarvis.test.ts` — the JARVIS demo cassette: determinism, tone, cache, teardown, no network access.
- `tests/editions.test.ts` — the three editions, the implemented/commercial boundary, and the `/health` edition field.

CI (`.github/workflows/ci.yml`) installs with `npm ci`, audits production dependencies, builds, runs the suite and the controlled benchmark, and verifies and exports the UI cassette, on Node 22 and Node 24.

---

<a id="benchmarks"></a>

## 📊 Benchmarks

Measured on the 2 vCPU / 3.8 GiB dev VM (Node 26), 6,000 requests with 100 concurrent clients against an admission cap of 8: **1,298 admitted (200), 4,702 shed (503 concurrency), 78.4% shed rate**, peak in-flight 8, and server RSS 67.0 MiB baseline with a 80.9 MiB peak. Second run: 1,212 admitted, 4,788 shed, 79.8%, RSS 67.6 MiB baseline with a 79.1 MiB peak. Reproduce with `npm run bench:flood`; hardware, methodology and raw output are in [benchmarks/README.md](benchmarks/README.md).

The benchmark runs the gateway in a separate process, so the load generator's own memory is not counted as server memory. The controlled harness `npm run bench` adds three rounds: a cap burst, a steady load under the cap (nothing shed), and a forced memory-budget shed before body parsing.

---

<a id="premortem"></a>

## ⚠️ Premortem — what can go wrong

A premortem asks one question before the work starts: *if this fails, why?* This is the honest list for APERTURE, kept in full. Read it before you deploy, and read it before you compare APERTURE with a paid edition.

**Risk exposure of the free edition.** APERTURE carries no licence fee, no renewal date, no seat count and no vendor dependency. You hold the source, you run it yourself, and the MIT licence lets you change it or leave. The technical limits below still apply: they are properties of the design, not defects that a paid edition hides.

- **Reclaim is GC-dependent.** Deleting the module from `require.cache` removes the gateway's last reference; the V8 heap decides when to hand the pages back. The tests assert eviction, not an instantaneous RSS drop.
- **RSS is process-wide.** The budget includes V8 heap growth and buffers of requests already in flight. It is a load-shedding signal, not per-cassette accounting.
- **Cassettes are trusted code.** The proof stops route injection and backdoor mounts; it is not a sandbox. A cassette can still `require('node:child_process')` like any dependency can. Run untrusted plugins in a separate process.
- **Express 4 only.** The proof reads Express 4's router shape and refuses to guess at another major.
- **Single process.** The budget and cap are per instance; a cluster multiplies them.

---

## 📁 Project layout

```text
src/
  platinum/engine.ts   💎 wiring order: silver → core → body parser → gold
  gold/proof.ts        🥇 router introspection + manifest proof
  gold/kernel.ts       🥇 the only code path that mounts a cassette route
  silver/cop.ts        🥈 RSS + concurrency shedding, LIFO teardown trigger
  copper/loader.ts     🥉 lazy load, wake, sleep, exactly-once teardown
  copper/types.ts      🥉 the cassette contract
  cassettes/           🥉 demo workers (jarvis, ledger)
  cassettes.ts         the manifest: the only place a route is declared
  manifest.ts          manifest schema + validation
  editions.ts          the three editions and what this repository can build
packages/
  angel-armor-ui/      📦 the UI Cassette (@deepdrop/angel-armor-ui)
tests/                 🧪 eight test files, 53 tests
bench/                 📊 bench/shed.js and bench/flood.js
benchmarks/            📊 methodology and measured results
ARCHITECTURE.md        🏛️ how the tiers fit together
docs/EDITIONS.md       🏷️ editions, capability matrix, JARVIS rename
Dockerfile             🐳 three-stage production image
docker-compose.yml     🐳 hardened local run
```

---

<a id="licence"></a>

## 📄 Licence, trademark and contact

**Angel Armor Legacy** is a product family of **DeepDrop Software Inc.**: **APERTURE** (B1), **JARVIS** (B2) and **LEGACY V3** (B3).

- **Licence (APERTURE):** the code in this repository is released under the [MIT License](./LICENSE). Copyright (c) 2026 DeepDrop Software Inc. Created by Angel Trejo Sotomayor.
- **Trademarks:** the names "Angel Armor", "Aperture Cassette Gateway", "DeepDrop", "Platinum Engine", "Gold Kernel", "Silver Cop" and "Copper Worker" are common-law trademarks of DeepDrop Software Inc. The MIT License does not grant trademark rights. See [TRADEMARK.md](./TRADEMARK.md) for the mark rules.
- **Commercial editions:** JARVIS and LEGACY V3 are the commercial editions of Angel Armor Legacy. They are not in this repository and are not covered by the MIT licence. They are licensed for one year at a time.
- **DeepDiagnose:** a separate product of DeepDrop Software Inc., with its own identity, source, repository and licence. It is not part of this repository and not covered by the MIT licence. DeepDiagnose Beta is included with a LEGACY V3 annual subscription at no extra charge.

### Where to get Angel Armor Legacy

| Edition | How to get it |
|---|---|
| **APERTURE** — B1 | Free, in this repository. Start at [Quick start](#quick-start). MIT licensed. |
| **JARVIS** — B2 | Annual commercial subscription. Write to **deepdropsoftware@gmail.com**. |
| **LEGACY V3** — B3 | Annual enterprise subscription, with DeepDiagnose Beta included. Write to **deepdropsoftware@gmail.com**. |

### Find your way around

| | |
|---|---|
| **Repository** | [github.com/deepdroptoronto/aperture](https://github.com/deepdroptoronto/aperture) |
| **Architecture** | [ARCHITECTURE.md](./ARCHITECTURE.md) |
| **Editions and capabilities** | [docs/EDITIONS.md](./docs/EDITIONS.md) |
| **Benchmarks and methodology** | [benchmarks/README.md](./benchmarks/README.md) |
| **Trademark rules** | [TRADEMARK.md](./TRADEMARK.md) |
| **Licence** | [LICENSE](./LICENSE) |

**Contact:** licensing, trademark permission, security reports and commercial enquiries — **deepdropsoftware@gmail.com**.

Forks are welcome, under a different name and without the trademarks.

---

<p align="center"><sub><b>Angel Armor Legacy™</b> · DeepDrop Software Inc. · APERTURE · JARVIS · LEGACY V3</sub></p>
