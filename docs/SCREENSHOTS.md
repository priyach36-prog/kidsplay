# Actual KidsPlay screenshots

Source: successful [Public demo candidate run 49329620298](https://github.com/sahnishant/kidsplay/actions/runs/49329620298), head `9c423289cad2668cc9cc68415e0766e3992294e7`. Synthetic 360×640 browser session. No personal child profile. The thumbnail is a resized real capture, not an illustration.

![First Play — touch the dog](screenshots/first-play.webp)

[Download the full-resolution Home and First Play screenshots from the run](https://github.com/sahnishant/kidsplay/actions/runs/49329620298/artifacts/16775533394) (GitHub artifact retention applies).

## Gameplay demonstration video (2026-12-14)

[Watch/download the actual First Play demonstration (WebM)](screenshots/first-play-demo.webm). Recorded using Playwright against the existing public preview at https://sahnishant.github.io/kidsplay/; verified release-revision.txt equals a999ae2356b129c44b693fa9071eb5a7bbb25f6b. Fresh synthetic browser context, 480 × 850 viewport, reduced motion, no personal profile, cross-origin browser requests blocked. The sequence opens the child navigation, enters practice, starts First Play, taps Dog and verifies discovery feedback. Silent browser recording, not a real-child session, a human acceptance test, or the newer #313 release. Reproduction: install dependencies/browser as in GAME_TUTORIAL.md; run `node scripts/capture-preview-demo.mjs` from repository root while the same revision remains live. The script refuses a changed public revision. No private child data was captured.
