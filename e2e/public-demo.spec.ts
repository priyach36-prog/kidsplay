import { expect, test } from '@playwright/test';
import { openCleanApp } from './helpers/childJourney';

test.use({ viewport: { width: 360, height: 640 }, reducedMotion: 'reduce', serviceWorkers: 'block' });

test('fresh child journey has no external requests; capture real synthetic screenshots', async ({ page, context }, testInfo) => {
  const external = new Set<string>();
  const failedAssets: string[] = [];
  const escapedAssets = new Set<string>();
  const origin = new URL(testInfo.project.use.baseURL!).origin;
  await context.route('**/*', async route => {
    const url = new URL(route.request().url());
    if (['http:', 'https:', 'ws:', 'wss:'].includes(url.protocol) && url.origin !== origin) {
      external.add(url.origin);
      await route.abort();
    } else {
      const basePath = new URL(testInfo.project.use.baseURL!).pathname;
      if (url.origin === origin && basePath !== '/' && !url.pathname.startsWith(basePath)) escapedAssets.add(url.pathname);
      await route.continue();
    }
  });
  page.on('response', response => {
    if (response.status() >= 400 && ['image', 'media', 'script', 'fetch'].includes(response.request().resourceType())) {
      failedAssets.push(new URL(response.url()).pathname);
    }
  });
  const basePath = new URL(testInfo.project.use.baseURL!).pathname;
  await openCleanApp(page, basePath);
  expect(new URL(page.url()).pathname).toBe(basePath);
  await page.screenshot({ path: testInfo.outputPath('home.png'), animations: 'disabled' });
  await page.getByLabel('Open child navigation').click();
  await page.getByRole('button', { name: 'Open practice activities' }).click();
  await page.getByRole('button', { name: 'Start First Play sampler' }).click();
  await expect(page.locator('[data-first-play-mode="first_play"]')).toBeVisible();
  await page.getByRole('button', { name: 'Dog', exact: true }).click();
  await expect(page.locator('[data-first-play-mode="first_play"]')).toHaveAttribute('data-feedback', 'discovery');
  await page.screenshot({ path: testInfo.outputPath('first-play.png'), animations: 'disabled' });
  expect([...external], 'Unexpected off-origin browser requests').toEqual([]);
  expect([...escapedAssets], 'Requests escaped deployment subpath').toEqual([]);
  expect(failedAssets, 'Failed app asset responses').toEqual([]);
  // Storage is origin-local; no real child name or profile is entered.
  await page.evaluate(() => localStorage.clear());
  expect(await page.evaluate(() => localStorage.length)).toBe(0);
});
