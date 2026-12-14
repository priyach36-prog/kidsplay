# Create your first learning game

This walkthrough reuses a real game already in the repository instead of inventing an engine or parallel content format.

## 1. Run KidsPlay from a fresh checkout

Requirements: Git, **Node.js 22** (as used in CI; check with `node -v`), and npm.

```sh
git clone https://github.com/sahnishant/kidsplay.git
cd kidsplay
npm ci
npm run dev
```

Open the local browser URL printed by Vite.

- `npm run dev` runs `npm run compile:content` automatically before starting Vite. In a fresh checkout, generated files such as `content/questions/__generated-from-knowledge.json` do not exist until compilation runs (they are listed in `.gitignore`).
- Use the supported Node.js 22 baseline and the CI npm toolchain. A local Node 26 / npm 11 run encountered missing cross-platform optional lockfile entries during `npm ci` and JSDOM `window.localStorage` failures; this does not establish a failure on Node 22. On Windows PowerShell with default restricted script policies, invoke `npm.cmd` / `npx.cmd` (or run from Command Prompt or Git Bash).

## 2. Inspect a working activity (recipe to play)

Follow one verified activity through the pipeline:

1. **Canonical concepts** — Open `content/learnables/animals.json`. It defines the concept IDs for animal homes (`animals.homes.kennel`, `animals.homes.burrow`, `animals.homes.stable`, `animals.homes.cowshed`, `animals.homes.coop`, and `animals.homes.den`).
2. **Knowledge source** — Open `content/knowledge/animal-homes.json`. The association set `knowledge.animals.homes.001` lists six verified entries (`dog-kennel`, `horse-stable`, `cow-shed`, `hen-coop`, `rabbit-burrow`, `lion-den`), each pairing a local `id` and stable `rowId` (such as `kr.animals.dog.home.kennel` and `kr.animals.rabbit.home.burrow`) with its canonical concept IDs.
3. **Activity recipe** — Open `content/recipes/animal-home-story-activities.json`. The existing story-focused activity uses `drag_to_target@1`:

```json
{
  "id": "animals.homes.match.story-pair.generated.001",
  "sourceRef": "knowledge.animals.homes.001",
  "engine": "drag_to_target@1",
  "entryIds": ["dog-kennel", "rabbit-burrow"],
  "difficulty": 1,
  "prompt": "Help Dheu take the dog and rabbit to the correct homes."
}
```

   For other engine examples built from the same knowledge source (`memory_pairs@1`, full six-pair `drag_to_target@1`, `word_search@1`, and `single_choice@1`), see `content/recipes/class2-living-world-activities.json`.
4. **Compiled generated question (read-only)** — Run `npm run compile:content` and open `content/questions/__generated-from-knowledge.json`, then search for `"animals.homes.match.story-pair.generated.001"`. `scripts/compile-knowledge.mjs` formats the recipe via `association_set@1->drag_to_target@1` into two draggable items (`dog-kennel:subject`, `rabbit-burrow:subject`), two drop targets (`dog-kennel:object`, `rabbit-burrow:object`), `solution.type: "target_assignment"`, and `knowledgeRefs: ["kr.animals.dog.home.kennel", "kr.animals.rabbit.home.burrow"]`. The compiler and evaluator own response truth; **do not edit `__generated-*.json` files directly**—always edit the source recipe or knowledge file and recompile.
5. **Pack reference and in-app play** — Open `content/packs/free-animals.json` (`free.animals-foundation.1`): `"animals.homes.match.story-pair.generated.001"` is listed in `questionRefs`. In `content/story/missions.json`, `mission.forest-explorer-trail` (*The Forest Trail Mix-Up*) and `mission.puppy-by-pond` launch from this pack and select this compact two-pair activity over the six-animal board (verified by `tests/story-director.behavior.test.ts`). To try it in the running dev app, select **Continue Forest Explorer Trail** on Home, step through the three opening story beats, and select **Start investigation · 7 clues**.

## 3. Make a focused contribution

1. Fork the repository and create a branch from current `main`.
2. Propose an independently authored extension that reuses existing verified rows and an existing engine contract — for example, pairing two other rows from `knowledge.animals.homes.001` (such as `horse-stable` and `cow-shed`) with a unique stable `id`, actual `entryIds` (or `rowIds`), and age-appropriate wording.
3. If adding a new fact instead of reusing existing rows, supply canonical concept IDs, source/rights provenance, and accurate review metadata; do not fabricate reviewed or curriculum status. Reuse existing visuals and provenance.
4. Run `npm run compile:content` and confirm your generated question appears in `content/questions/__generated-from-knowledge.json` before adding its ID to `questionRefs` in the appropriate existing pack.

## 4. Verify

Run compilation and focused checks first, then the full repository gate:

```sh
npm run compile:content
npm run validate:pack-composition
npx vitest run tests/story-director.behavior.test.ts
npm run check
```

- `npm run check` runs content compilation and validators, Svelte/TypeScript typecheck, production build, bundle budget validation, and the full Vitest suite.
- For UI or delivery changes, install Chromium once and run the affected Playwright journey (or full E2E suite) after building:

```sh
npx playwright install chromium
npm run build
npx playwright test e2e/forest-level1.spec.ts
# or run all browser journeys:
npm run test:e2e
```

Verify gentle retry, small-screen targets (at least 44px), no answer leak, reduced motion, and correct independent/assisted evidence. Real child feedback requires anonymised adult-supervised review; never claim unperformed checks or human acceptance.

Submit the learning objective, source/rights details, actual test commands/results, environment, and remaining human gates in a PR. Do not publish unreviewed educational material. See [CONTRIBUTING.md](../CONTRIBUTING.md), [LEARNING_CONTRIBUTIONS.md](LEARNING_CONTRIBUTIONS.md), and the [engine manifest](../content/engines/manifest.json) for additional mechanics.

## 5. Reproduce the tutorial contract without changing source

From a fresh checkout, use Node 22 (the supported CI baseline), then run:

```sh
node scripts/compile-knowledge.mjs
node scripts/verify-game-tutorial.mjs
```

Expected: PASS: tutorial recipe, compiled answers and free pack reference agree. The generated assignment maps the dog to its kennel and the rabbit to its burrow. This is a compiler/pack verification, not an independent human gameplay review. For the full browser journey, install dependencies with the supported Node 22/npm toolchain, run the app and follow step 4. If using a newer npm major, do not regenerate the lockfile merely to work around install differences; use the CI toolchain first.

Fresh-checkout source compilation and pack/answer inspection performed on 2026-12-14 at e9f08db07bcbe4c3b3157f633cd05f39d159b563; compiler emitted 840 direct questions and 39 crossword authoring items. Independent contributor feedback remains welcome in #309.
