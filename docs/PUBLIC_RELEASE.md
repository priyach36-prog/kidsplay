# Public browser and Android releases

A public source repository is not evidence of a certified child-facing release. The existing source is public; the release gates in [#307](https://github.com/sahnishant/kidsplay/issues/307) remain authoritative.

## Browser candidate
Run npm ci, npm run build, npx playwright install chromium, then npx playwright test e2e/public-demo.spec.ts. The Public demo candidate Actions workflow produces an exact-head dist artifact, synthetic gameplay screenshots and source inventory. It does not deploy or certify a release.

Serve dist/ using static HTTPS hosting; test the intended production base path (including /kidsplay/ if using GitHub Pages), asset responses, audio, refresh, network restrictions and accessibility. The Vite base is relative and bundled registry/audio URL handling is deployment-base aware; the candidate and Pages workflows now include a separate repository-subpath browser test; successful execution and live hosting verification are still required. Do not promise an offline web reload without an independently tested service worker/cache policy. Packaged Android offline operation is a separate gate.

Before public distribution: complete rights and privacy review, review dependency/CI security, validate all relevant journeys and confirm the deployment's actual privacy notice. If GitHub Pages is chosen, a maintainer must enable Pages in repository Settings, choose the hosting source, and deploy only the approved exact-head artifact. Do not deploy unreviewed source content or publish screenshots showing a real child's identity.

## Android
The existing [Android Debug APK workflow](https://github.com/sahnishant/kidsplay/actions/workflows/android-debug.yml) builds and uploads a debug APK and performs automated packaged smoke checks. Select a successful main run and download its APK artifact for internal testing; verify the exact revision against [#33](https://github.com/sahnishant/kidsplay/issues/33). This is not a signed distribution release. No actual public release is established yet.

For a signed public release, use a stable application ID, approved version, protected release signing key (never commit it), verified APK/AAB hashes, device acceptance, rights/privacy clearance and changelog. Publish the accepted artifact on GitHub Releases; do not present a debug APK as production or overwrite a previously published release.

## Exact-head evidence and deployment gate

The browser candidate at 9c423289cad2668cc9cc68415e0766e3992294e7 passed and produced [dist artifact](https://github.com/sahnishant/kidsplay/actions/runs/49329620298/artifacts/16776842062), [screenshots](https://github.com/sahnishant/kidsplay/actions/runs/49329620298/artifacts/16775533394) and [inventory](https://github.com/sahnishant/kidsplay/actions/runs/49329620298/artifacts/16776502113). Artifacts are temporary; they are not a hosted service.

After rights and privacy review, enable GitHub Pages with GitHub Actions as source. Dispatch the manual Public Pages release workflow on main with the exact approved SHA and approval confirmation. It builds and tests the chosen revision before deployment; environment approval and repository Pages settings remain maintainer responsibilities. The candidate can be tested locally without deployment.

## Signed Android candidate preparation

The maintainer authorized release work on 2026-12-14. The existing fully tested 9c42328 debug APK is available for evaluation from [the successful Android run](https://github.com/sahnishant/kidsplay/actions/runs/49329620304/artifacts/16777755567). It is a debug-signed PR candidate, not a main-bound #33 physical acceptance artifact or public distribution release.

The manual Android signed candidate workflow requires an exact main SHA, monotonically increasing version code, version name and protected android-release environment. Configure ANDROID_RELEASE_KEYSTORE_B64, ANDROID_RELEASE_STORE_PASSWORD, ANDROID_RELEASE_KEY_PASSWORD and ANDROID_RELEASE_KEY_ALIAS as environment secrets, and ANDROID_RELEASE_CERT_SHA256 as the independently recorded signing certificate SHA-256 variable. Generate and back up the persistent key privately under maintainer control; never commit or paste it in a chat or issue. The workflow builds, aligns, signs, verifies the expected certificate and publishes only a candidate artifact with SHA-256 and revision. Review the actual signed APK on physical devices before publishing; the existing #33 main-debug evidence cannot be substituted for signed-build observations. No release credentials have been created or configured here.

See [Privacy information](PRIVACY.md). Owner authorization is recorded, but independent third-party rights, verified deployment and actual physical acceptance are not established by that authorization.

## Live preview

The first public preview was deployed and verified over HTTPS in [run 49335741946](https://github.com/sahnishant/kidsplay/actions/runs/49335741946). Published revision: 0e0e903910b8c3cc3c6f4a5d6c321637b8732955. Play at https://sahnishant.github.io/kidsplay/. New content and installable web distribution changes require independent qualification and explicit release approval. The preview is not a complete third-party rights or physical device certification.
