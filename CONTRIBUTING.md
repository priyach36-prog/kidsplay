# Contributing to KidsPlay

KidsPlay welcomes developers, educators, translators, artists, parents and accessibility contributors. Children should not need a GitHub account to play or give feedback; adults should submit feedback without identifying them.

## Choose a contribution

1. Read the [learning roadmap](docs/OPEN_LEARNING_ROADMAP.md) and [existing issues](https://github.com/sahnishant/kidsplay/issues); check #1, #174 and #210 and current PRs for overlap.
2. For small fixes, fork the repo and make a focused change from current main. For new games, engines, curriculum packs or architecture, propose the learning objective and reuse plan on an existing issue before implementation.
3. Use Node.js 22, run npm ci and npm run dev. Follow the established content contracts; add or update focused tests and run npm run check. For child-facing changes also run the affected Playwright journeys and describe physical-device or human review still needed.
4. Submit a PR with the child-facing outcome, relevant issue, changes, validation commands/results, rights/source details and limitations. Never claim unperformed testing or human acceptance.

## Quality rules

- Play first; avoid unnecessary text, punishment, timers, coins or pressure. Make actions meaningful and mistakes recoverable.
- Reuse canonical knowledge, existing engines, evaluation and progress. Keep content independent of presentation.
- Add age/demand and accessibility considerations, large touch targets, reduced motion and a non-audio alternative where applicable.
- Preserve first-attempt, assisted and exposure-only evidence separately. Do not count a story or exploration as mastery.
- Keep the core runtime offline-capable; avoid unnecessary dependencies and network calls.
- Independently author prompts, facts and visuals. See [learning contributions](docs/LEARNING_CONTRIBUTIONS.md), [asset rules](docs/ASSET_SOURCES.md) and [licensing](LICENSE_SCOPE.md).

Contributions must be yours to submit. First-party software contributions are offered under MIT; educational content must specify a compatible licence and provenance before admission. Follow the [code of conduct](CODE_OF_CONDUCT.md). Report vulnerabilities privately via [SECURITY.md](SECURITY.md).
