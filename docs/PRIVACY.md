# KidsPlay privacy information for parents and teachers

This notice describes the current offline-first learning application and browser candidate, not an assertion that every future service or host has the same behavior. KidsPlay is intended for supervised learning. No account is needed for the core local learning experience.

## Information stored on your device

The app stores a chosen player name or nickname, avatar, learning progress, attempts, goals, story progress, practice checkpoints and sound preferences in local browser/application storage. Use a nickname rather than a real name. This storage is not application-encrypted; other people who can access the same device/browser profile may see it. Do not use it as a confidential school record.

The current local learning design does not require advertising, analytics, a cloud account, public messaging, GPS or uploading a child's profile. A browser or operating system can have its own services and settings; local speech uses eligible on-device voices when available. The tested browser journey blocked external requests, but that is not proof covering all routes or device services.

## Website hosting

A static host necessarily receives ordinary connection information (such as IP address, requested resource and browser information). If hosted on GitHub Pages, GitHub's own privacy terms apply to its hosting: https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement. If Cloudflare Pages is chosen, its hosting privacy policy applies: https://www.cloudflare.com/privacypolicy/. The browser installable build caches only versioned public application resources; it does not cache profiles or transmit learning progress. The final live host and its network behavior must be checked before representing this notice as complete for that deployment.

## Clearing information

On the browser, remove site data for the KidsPlay origin using browser settings. This erases progress, name/avatar and preferences for that origin; other sites sharing the same origin may also be affected. On Android, use Settings > Apps > KidsPlay > Storage > Clear storage. Clearing data is destructive. Uninstalling may also remove local data, subject to device backup settings. Do not rely on a partial in-app progress reset for full deletion.

## Contact and safeguards

An adult should report a privacy or safety concern using the private contact route in [SECURITY.md](../SECURITY.md), not a public issue with identifying information. Never upload a child's name, photo, voice, school or contact details to GitHub. See [child safety requirements](CHILD_SAFETY.md) for release gates. This is not a legal compliance certification; changes in collection or hosting require notice review.
