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
