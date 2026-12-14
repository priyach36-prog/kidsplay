# Reproducible AI-assisted maintenance

This documents a measured maintenance example; it is not a claim about Codex usage telemetry, productivity gains, or independent human review.

## Workflow

1. Establish exact main/head, issue, scope and existing invariants before editing.
2. Use Codex/AI assistance to propose focused changes and review diffs; never treat generated educational claims or rights as reviewed.
3. Reuse the canonical learning graph, evaluator and existing budget tests. Do not loosen thresholds to pass.
4. Execute the repository's existing checks on the exact PR head, record actual test counts and run IDs. Review failure and retry evidence; merge only after the agreed qualification.
5. Compare merged tree SHA with qualified tree SHA. Keep release, educator, rights and device acceptance separately gated.
6. For subsequent maintenance, record task, starting and ending SHA, tool/model where evidenced, actual human corrections, executed tests, elapsed time if measured, defects/rollbacks, and outstanding evidence. Do not invent token usage or savings.

## Worked example: consolidated PR #313 (2026-12-14)

- Head beecffb628842d8ebf25bae4b6213483b6dbb35f; merged e9f08db07bcbe4c3b3157f633cd05f39d159b563.
- Identical qualified/merged tree ea301c0149beb192347583e028c953258906195f.
- Consolidated #314 and #315; four practice studios and ten number/science activities; Hindi/Bengali remain development-only.
- Windows check: 206 files, 1,120 tests; total JS 916.9 KiB (limit 948), core gzip 166.2 KiB (limit 169.5). Candidate: 916.7 / 166.3 KiB. No thresholds increased.
- Six successful workflows: [Windows](https://github.com/sahnishant/kidsplay/actions/runs/49342536508), [browser](https://github.com/sahnishant/kidsplay/actions/runs/49342536511), [Android debug](https://github.com/sahnishant/kidsplay/actions/runs/49342536467), [Android offline stories](https://github.com/sahnishant/kidsplay/actions/runs/49342536452), [graph](https://github.com/sahnishant/kidsplay/actions/runs/49342536498), [demo candidate](https://github.com/sahnishant/kidsplay/actions/runs/49342536473).
- Prior reported budget failures were resolved by emitting studio/asset registry data through the existing runtime data pipeline. These are engineering measurements, not measured AI time savings.
- Reproduction: checkout the exact head, use Node 22 and npm ci, run npm run check; use the workflow definitions for the platform/browser jobs. Rights and human acceptance are not inferred.

## Future evidence

Record the actual Codex task/session reference (if available), changed files, baseline and final measurements, failed and successful commands, reviewer and decision. Never publish prompts containing private source data, secrets or child identifiers. This record does not prove a particular Codex session executed every historical commit.
