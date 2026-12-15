# KidsPlay Game Kit — start with existing building blocks

This is a quickstart for the existing content compiler and reusable interaction engines, not a new SDK or runtime.

## Your first activity

1. Use Node.js 22. Follow [the verified game tutorial](GAME_TUTORIAL.md) to install dependencies and run the app.
2. Choose an objective and existing canonical concept. Read [learning contributions](LEARNING_CONTRIBUTIONS.md).
3. Find a matching mechanic in [engine manifest](../content/engines/manifest.json). Start with the animal-home example in [recipes](../content/recipes/animal-home-story-activities.json). Reuse its existing knowledge rows; do not edit generated questions directly.
4. Create a unique recipe ID, select existing entry IDs and write an original prompt. Add the reference to the appropriate existing pack only after compiling successfully.
5. Run the existing compiler and verifier.

```sh
npm run compile:content
node scripts/verify-game-tutorial.mjs
npm run validate:pack-composition
npm run check
```

The tutorial verifier checks the existing tutorial contract, not every new recipe. Add focused tests for your own activity and follow the tutorial for affected browser journeys. A new activity needs accurate rights/provenance, accessibility, independent/assisted evidence handling and appropriate educational review. A prototype or draft must not masquerade as a released, reviewed game.

For a real first task see [#332](https://github.com/sahnishant/kidsplay/issues/332). Educators may submit a design and answer examples without writing code. Future preview tooling should reuse the same compiler and evaluator; no separate content schema is proposed here.

## Develop from a browser

A Node 22 devcontainer is provided for GitHub Codespaces or VS Code Dev Containers. Create a codespace from your fork, then run `npm ci` and `npm run dev -- --host 0.0.0.0`. Open forwarded port 5173; keep it private. Codespaces quotas and charges depend on your account. No public deployment, paid API or child account is required. If Linux optional native dependencies are missing, use the existing pinned-version remediation in [public demo CI](../.github/workflows/public-demo-candidate.yml) rather than changing the lockfile. This configuration is a candidate until an actual fresh Codespaces session has been verified.
