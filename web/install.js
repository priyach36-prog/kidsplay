// Browser distribution only. Native Android bundles do not include this script.
const status = document.querySelector('[data-offline-status]');
function report(message) { if (status) status.textContent = message; }
if ('serviceWorker' in navigator && window.isSecureContext) {
  navigator.serviceWorker.register(new URL('./service-worker.js', import.meta.url), { updateViaCache: 'none' })
    .then(async registration => {
      const ready = () => {
        if (navigator.serviceWorker.controller) report(registration.waiting ? 'Offline files ready. An update is available after all KidsPlay tabs close.' : 'Offline files ready. Keep this site’s data to play without a connection.');
      };
      const watch = worker => {
        if (!worker) return;
        worker.addEventListener('statechange', () => {
          if (worker.state === 'redundant' && !navigator.serviceWorker.controller) report('Offline preparation did not finish. Reopen KidsPlay online to try again.');
          ready();
        });
      };
      watch(registration.installing);
      registration.addEventListener('updatefound', () => watch(registration.installing));
      navigator.serviceWorker.addEventListener('controllerchange', ready);
      ready();
    }).catch(() => report('Offline preparation unavailable. You can still play online.'));
} else {
  report('Offline installation is unavailable in this browser.');
}
