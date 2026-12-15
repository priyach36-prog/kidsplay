<p align="center"><img src="docs/branding/kidsplay-wordmark.svg" alt="KidsPlay — Learn through play" width="340"></p>

# KidsPlay — Learn through play

**An open-source educational playground. Built for children, built together.**

Every child deserves the opportunity to learn through play. KidsPlay combines games, stories, puzzles and interactive discovery with a lightweight, offline-first design. We welcome developers, teachers, artists, translators, researchers and families to help make foundational learning freely accessible.

[**Play online**](https://sahnishant.github.io/kidsplay/) · [**Find your first contribution**](https://github.com/sahnishant/kidsplay/contribute) · [Releases](https://github.com/sahnishant/kidsplay/releases) · [For parents and teachers](docs/PARENTS_AND_TEACHERS.md)

[![MIT software licence](https://img.shields.io/badge/software-MIT-blue)](LICENSE_SCOPE.md) [![Release](https://img.shields.io/github/v/release/sahnishant/kidsplay?include_prereleases)](https://github.com/sahnishant/kidsplay/releases) [![Good first issues](https://img.shields.io/github/issues-search/sahnishant/kidsplay?query=is%3Aopen%20label%3A%22good%20first%20issue%22&label=good%20first%20issues)](https://github.com/sahnishant/kidsplay/contribute)

## See KidsPlay in action

<p><a href="https://sahnishant.github.io/kidsplay/"><img src="docs/screenshots/home.png" alt="Actual KidsPlay home and Forest Explorer Trail" width="210"></a> <a href="https://sahnishant.github.io/kidsplay/"><img src="docs/screenshots/first-play.webp" alt="Actual First Play gameplay" width="210"></a></p>

[Watch a real gameplay recording](docs/screenshots/first-play-demo.webm) · [Screenshot provenance](docs/SCREENSHOTS.md)

| Discover | Examples |
| --- | --- |
| First Play | Touch, listen, find, sort and match |
| Adventure | Forest Explorer, guided missions and discovery |
| Play | Counting, fractions, mazes, memory, tracing and puzzles |
| Learn About | Earth, Lion and Fire Station topic exploration |
| Stories and literacy | Narrated stories, vocabulary, phonics and word building |

These are implemented experiences or pilots, not a claim of complete human review, curriculum coverage or release availability. See the [learning catalogue](docs/LEARNING_CATALOGUE.md). English is the current baseline; Hindi and Bengali picture-first pilots are development-only pending educator and device review.

## Join the community

You do not need to be a programmer. Pick a small task, comment on the issue, and submit your contribution for review.

| If you enjoy… | Start here |
| --- | --- |
| Building games | [Create an animal-home activity](https://github.com/sahnishant/kidsplay/issues/332) · [Game Kit quickstart](docs/GAME_KIT.md) |
| Teaching | [Review fractions](https://github.com/sahnishant/kidsplay/issues/333) · [Design clock play](https://github.com/sahnishant/kidsplay/issues/335) |
| Art and storytelling | [Illustrate everyday objects](https://github.com/sahnishant/kidsplay/issues/339) · [Write a micro-story](https://github.com/sahnishant/kidsplay/issues/340) |
| Languages | [Hindi](https://github.com/sahnishant/kidsplay/issues/341) · [Bengali](https://github.com/sahnishant/kidsplay/issues/342) |
| Testing | [Offline web](https://github.com/sahnishant/kidsplay/issues/344) · [Android phone](https://github.com/sahnishant/kidsplay/issues/345) |
| Accessibility | [Keyboard and motion](https://github.com/sahnishant/kidsplay/issues/331) · [Contrast](https://github.com/sahnishant/kidsplay/issues/346) |

[All beginner issues](https://github.com/sahnishant/kidsplay/contribute) · [How to contribute](CONTRIBUTING.md) · [Community discussions](https://github.com/sahnishant/kidsplay/discussions) · [Community and credits](docs/COMMUNITY.md) · [Roadmap](docs/OPEN_LEARNING_ROADMAP.md)

## Get started

Requirements: Git, Node.js 22 (as used in CI), npm.

```sh
git clone https://github.com/sahnishant/kidsplay.git
cd kidsplay
npm ci
npm run dev
```

Open the local URL printed by Vite. No paid API key is required for the core local development journey.

```sh
npm run check      # content validation, typecheck, build, bundle budget, behavior tests
npm run build      # native-compatible production runtime
npm run build:web  # installable browser distribution (offline cache candidate)
npm run preview    # preview production build
npx playwright install chromium
npm run test:e2e   # browser journeys
```

Android is the primary packaged target using Capacitor. Follow [Android setup](docs/ANDROID.md) and [device acceptance](docs/ANDROID_BETA_ACCEPTANCE.md). Browser testing is not a substitute for physical device or child acceptance.

## Where we are going

**Now:** improve existing play, complete rights and release checks, welcome first contributions.

**Next:** more reusable learning activities, reviewed regional languages, accessible discovery and modest-device testing.

**Later:** easier activity authoring for educators, more curriculum companions, and community-led subject and language maintenance.

See the [public learning roadmap](docs/OPEN_LEARNING_ROADMAP.md). Optional structured goal programmes or diagnostics may be offered separately; purchasing them is not a condition of the open software or foundational learning mission.

## Install and release status

The [public installable web preview](https://sahnishant.github.io/kidsplay/) is published. Use your browser's Install app / Add to Home Screen option where supported; offline assets are prepared on the first online visit. Android debug builds are for evaluation, not signed public releases. Full rights clearance and human/physical-device acceptance are separate.

[Release evidence and exact revisions](docs/COMMUNITY_RELEASE_STATUS.md) · [Installation guide](docs/PUBLIC_RELEASE.md) · [Android setup](docs/ANDROID.md) · [Changelog](docs/RELEASE_CHANGELOG.md)

## How learning works

```text
Canonical knowledge → profile/planner → formatter/question bank
                    → reusable interaction engine → evaluator → local progress
```

Story, audio and semantic visuals sit above this pipeline; they do not own answer truth. Exploration and listening are valuable in their own right and are not treated as mastery evidence. The same concept can be encountered through many interactions rather than copied into separate fact banks.

- **content/** — canonical knowledge, learnables, questions, profiles, source metadata, scenes and experience definitions
- **src/** — Svelte UI, game engines, plain TypeScript evaluation and learning runtime
- **scripts/** — compilation, validation, reporting and authoring
- **public/** — bundled artwork and audio; see separate rights notices
- **native/** — Android integration
- **tests/** and **e2e/** — behavior and browser tests

Read [architecture](docs/ARCHITECTURE.md), [asset provenance](docs/ASSET_SOURCES.md) and [learning graph](docs/CANONICAL_LEARNING_GRAPH_V2.md). Prefer reusable interactions over bespoke engines and avoid a second progress store, question bank, story graph or audio system.

## Licence, safety and privacy

Original software within the [MIT licence scope](LICENSE_SCOPE.md) is open source. Learning content, artwork, audio and third-party data have separate licences or unresolved rights. Only expressly cleared content may be reused under its applicable licence. Do not submit textbook copies or identifiable child data. KidsPlay is independent of curriculum publishers and examination bodies.

Our design commitments include local-first progress, age-appropriate play, no behavioural advertising, no child-facing public messaging and no manipulative reward loops; these are not a compliance certification. [Child safety](docs/CHILD_SAFETY.md) · [Privacy](docs/PRIVACY.md) · [Security reporting](SECURITY.md) · [Code of conduct](CODE_OF_CONDUCT.md).

Internal work remains governed by [#1](https://github.com/sahnishant/kidsplay/issues/1), [#174](https://github.com/sahnishant/kidsplay/issues/174) and [#210](https://github.com/sahnishant/kidsplay/issues/210). The [launch tracker #307](https://github.com/sahnishant/kidsplay/issues/307) records outstanding release and community gates.
