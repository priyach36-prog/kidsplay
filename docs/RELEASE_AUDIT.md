# Open-source release audit — initial source review

Baseline: main 55cfd821b2182296d1ec98e3e1af9c6c54ef22a5; follow-up work tracked by #307. This is a source inspection, not certification.

## Rights
| Area | Evidence | Disposition |
| --- | --- | --- |
| Original software | Root MIT and LICENSE_SCOPE.md | Confirm contributor ownership; do not apply to unrelated data |
| Fluent artwork | Registry, pinned source blob hashes, retained MIT notice | Run existing validate-assets.mjs; preserve licence in distributions |
| Lexicon | content/lexicon/sources.json, open/README.md | OEWN CC BY 4.0; WortUniversum CC BY-SA 4.0; preserve attribution and derivative boundaries |
| Curriculum | NCERT source manifest and independent-expression policy | Source rights explicitly reserved; source PDF excluded by manifest; verify actual history and derived expression |
| Assessment references | SOF evidence status and alignment registry | No endorsement or right to reproduce official exam material |
| Stories, SVGs, generated art/audio | Manifests and review records | Establish ownership, permitted generation/source terms and exact file licences; human content acceptance is not rights clearance |
| Evidence and dependency distribution | qa/, lockfile | Check no identifying data, notices and third-party licences |

Use node scripts/release-inventory.mjs to regenerate counts from tracked source, not as a substitute for rights review. Run node scripts/validate-assets.mjs and existing content/lexicon validators; retain attribution and legal review. Do not designate uncleared original learning assets as CC BY solely because the software is MIT.

## Privacy and security
Source inspection found localStorage for child name/avatar, progress and audio preferences; generated runtime JSON uses fetch for emitted local assets. Android speech explicitly excludes network-required voices; browser speech chooses local voices. These are encouraging controls, not evidence of every network path, OS behavior or hosting policy. Browser storage is not encrypted by the application. A nickname is preferable; no need to provide a child's real name.

The candidate Playwright test blocks and records cross-origin HTTP requests during one synthetic child journey and captures real screenshots. It also verifies the browser can clear origin storage; it does not establish an in-app complete reset, all routes, OS network isolation, or legal compliance. Inspect native permissions, local data reset and outbound links in actual builds before release. Use a dedicated browser profile/origin and clear site data when needed; for Android, clear app storage through device settings (destructive).

The existing checkout workflows inspected previously do not reference explicit secrets; some manual/push editorial jobs have contents: write. Review default permissions, action pinning and write-enabled branch restrictions with repository settings access. The manual history audit scans fetched reachable refs with redacted Gitleaks and separate filename triage. No history scan results yet; never put raw findings, credential values or child identifiers in public issues. Investigate suspected leaks privately, rotate affected credentials and handle history remediation separately.

## Recorded history and browser evidence (2026-12-14)

At revision 9c423289cad2668cc9cc68415e0766e3992294e7, [history audit](https://github.com/sahnishant/kidsplay/actions/runs/49329620481) completed successfully. Its log records 7 fetched refs, 1,212 unique historical paths and no matches to the three filename-triage rules; Gitleaks reported no secret findings. This is a scan of fetched reachable history, not private-data detection in every file, unreachable objects, external forks or rights clearance. [Browser candidate](https://github.com/sahnishant/kidsplay/actions/runs/49329620298) passed; artifacts are bound to that revision. New changes require their own tests.

Generate a file-by-file review queue with `node scripts/file-rights-inventory.mjs > file-rights-inventory.json`. It distinguishes exact registered assets from source-derived and unresolved paths; it deliberately does not mark unverified content as cleared. Do not commit reviewer evidence containing personal information.

## Maintainer release authorization

Maintainer authorized proceeding on 2026-12-14. This authorizes release preparation and the explicit first-party content designation in LICENSE_SCOPE.md, not third-party rights, a fabricated human review or bypassing physical evidence. The file inventory still flags unresolved paths. A scoped privacy notice and protected signing candidate workflow have been added. The exact previous head 184ae4b passed graph and history checks, but production builds failed core gzip by a rounded sub-0.05 KiB. Subsequent source optimization is under qualification; existing budget thresholds remain unchanged.

The four new original studio questions reside in content/questions/open-learning-studios.json (superseding the earlier candidate fixture). Their first-party expression is designated CC BY 4.0; editorial review and runtime qualification are separate. No textbook wording, artwork, source PDFs or official assessment content were added.

## Pinned upstream asset evidence (2026-12-14)

All 34 registered Fluent Emoji SVG files were independently matched against the complete upstream Git tree at revision 1ffb34c752ecf5d402f04cfb4b392c77f57c54bc, not merely against locally declared hashes. Every local Git blob, manifest sourceBlobSha, and upstream path/blob matched. Upstream tree contained 27,127 entries and was not truncated. The retained notice is textually identical after whitespace normalization. See [pinned upstream licence](https://github.com/microsoft/fluentui-emoji/blob/1ffb34c752ecf5d402f04cfb4b392c77f57c54bc/LICENSE). This evidence covers the registered 34 SVGs, not other artwork, audio or content. Official [OEWN](https://en-word.net/) confirms CC BY 4.0; the [WortUniversum dataset card](https://huggingface.co/datasets/cstr/grundwortschatz-voc-en) confirms CC BY-SA 4.0. Preserve attribution and separately review derivative boundaries. No blanket clearance claimed.

Studio catalogue regression: preserve the original same-half comparison series (4/6/8 equal parts); place the new half-and-quarter design under Make and share. Extend the exact sharing placement expectation rather than weakening the prior assertions. Public demo candidate passed at deee488; full test suite identified these two stale placement assertions. No JS or visual thresholds were changed.

## Consolidated release review — 2026-12-14

At main e9f08db07bcbe4c3b3157f633cd05f39d159b563, the verified PR #313 tree equals the merged tree ea301c0149beb192347583e028c953258906195f. All six exact-head engineering workflows passed. A fresh checkout ran the file inventory across 1,172 paths: 709 repository-file review, 367 unresolved, 37 source-derived review, 21 curriculum/assessment review, 34 registered third-party, 3 specifically designated first-party, 1 retained notice. The unresolved set includes 41 public audio, 55 knowledge, 37 recipes, 32 learnables, 31 lexicon, 31 vocabulary visuals and 20 question files. The asset validator passed all 34 registered assets. No tracked PDF/EPUB/DOCX was found by the filename check. This does not clear expressive derivatives, generated art or the rights of audio inputs. The number/science question bank declares original draft authorship, not independent ownership proof. Keep unresolved files pending; require exact source/author/licence and distribution disposition for each. The uploaded NCERT chapters visibly reserve publication rights; do not distribute the reference PDFs or reproduce their protected expression. General facts and independently authored exercises can be used with provenance; no blanket educational exception is assumed.

Repository settings inspected: read-only default workflow permissions; Actions cannot approve PR reviews; secret scanning and push protection enabled. Private vulnerability reporting was disabled and has now been enabled. Dependabot alerts/security updates were enabled in this pass. Main remains unprotected; required reviews/branch policy and immutable action SHA pins remain open. The android-release environment was not found and no repository signing secrets were listed. No key material was accessed or created. Browser candidate checks one synthetic child journey, same-origin request boundary and localStorage clearing; static source search found no explicit HTTP endpoints in src/native other than SVG namespace. This is not an exhaustive network audit, OS isolation, full reset or legal compliance certification. Packaged permissions, all adult boundaries, actual physical devices, and remaining audio/editorial review still need evidence.

The previous public preview remains at a999ae2356b129c44b693fa9071eb5a7bbb25f6b; do not deploy the new main merely because its tests passed. Draft release v0.1.0-preview.1 remains bound to that existing preview. See RELEASE_CHANGELOG.md, FEEDBACK_PILOT.md and CODEX_MAINTENANCE.md.

## Actual web distribution inspection

Downloaded the exact-head Public demo candidate artifact 16783933737 from run 49342536473 and inventoried all 205 emitted files. Results: 34 registered artwork hashes matched, 39 audio hashes matched their candidate manifest (rights still pending), 2 phonics audio files did not match their recorded hashes, 3 other media files (quiet-creek-scene.svg and the two icons) need provenance review, 124 compiled code/content files and 3 notice/other files need applicable source/licence review. No registered art or manifest audio path was missing and no restricted-extension files were detected. The two mismatches are prereader/phoneme-f.ogg (1191 bytes vs manifest 1215) and prereader/phoneme-s.ogg (1291 bytes vs manifest 1285). Do not silently replace candidate hashes or treat these as human-approved. Investigate the exact checked-in/generator output and obtain audio/educator acceptance. Run `node scripts/distribution-rights-inventory.mjs <downloaded-artifact-directory>`; it deliberately exits nonzero on the known mismatches. See RELEASE_DISTRIBUTION_RIGHTS_20261214.json for exact emitted paths and SHA-256 digests. This is an evidence inventory, not clearance or permission to distribute.

After enabling Dependabot, GitHub reported 57 open alerts (2 critical, 32 high, 18 moderate, 5 low). Remediation PRs #317–#326 are open. Prioritize Capacitor Android #320, cross-spawn #323 and runtime devalue #318. Do not publish a release until affected dependency paths and exact-head candidate are qualified. See #307 for live status.
