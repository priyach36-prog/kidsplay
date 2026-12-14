# Contributing learning experiences

The aim is meaningful play, not simply more questions. Use the canonical learning graph and question contracts rather than creating a parallel curriculum engine.

For each proposed activity, include:

- A concrete learning objective and topic; intended demand band and prerequisite skills rather than an inflexible age gate.
- A playful action (touch, match, assemble, count, compare, explore, listen or tell a story), expected child feedback and a gentle retry path.
- An existing engine/experience recipe and canonical concept references. Propose a new engine only when existing ones cannot express the learning action.
- Independently authored wording and original or licensed visuals/audio with exact provenance, licence and review status.
- Evidence classification: exploration/listening is not mastery; practice distinguishes independent first attempt, assistance and retry.
- Accessibility: no-reading option where appropriate, large targets, reduced motion, audio alternative and usable small-screen layout.
- Validation: content validators, behavior and affected browser journey; human/editorial review where required.

## Example proposal (not a runtime schema)

Objective: distinguish halves and quarters. Child action: share a picnic item equally among two or four friends. Reuse equal_parts@1. Feedback: show equal shares, allow correction without lost lives. Evidence: record independent committed allocation separately from assisted success. Review: verify fractional meaning, artwork rights and physical touch usability.

Start with content/engines/manifest.json, src/contracts/question.ts, docs/ARCHITECTURE.md, docs/ASSET_SOURCES.md and existing content examples. Follow the actual schema and compile/validate using npm run check. Curriculum labels require source provenance and documented review; never copy textbook pages, questions, illustrations or exam papers merely because they are accessible online.
