import { expect, test } from '@playwright/test';
test.use({ viewport: { width: 360, height: 640 }, reducedMotion: 'reduce' });
const journeys = [
  { name:'Hindi', locale:'hi-IN', mute:'आवाज़ बंद करें', wrong:'गाय', next:'आगे', again:'फिर खेलें', back:'वापस', items:['कुत्ता','घंटी','कुत्ता','पृथ्वी','कुत्ता','सेब','खाली बाल्टी'], targets:['कुत्ते की जगह','सेब की जगह'] },
  { name:'Bengali', locale:'bn-IN', mute:'শব্দ বন্ধ করো', wrong:'গরু', next:'এগিয়ে যাও', again:'আবার খেলো', back:'ফিরে যাও', items:['কুকুর','ঘণ্টা','কুকুর','পৃথিবী','কুকুর','আপেল','খালি বালতি'], targets:['কুকুরের জায়গা','আপেলের জায়গা'] }
];
for (const journey of journeys) test('supervised ' + journey.name + ' pilot completes seven activities using original interaction engines', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.getByLabel('Open child navigation').click();
  await page.getByRole('button', { name: 'Open practice activities' }).click();
  await page.getByRole('button', { name: 'Start ' + journey.name + ' First Play pilot' }).click();
  const surface = page.locator('[data-first-play-locale="' + journey.locale + '"]');
  await expect(surface).toBeVisible();
  await page.getByRole('button', { name: journey.mute }).click();
  const progressBefore = await page.evaluate(() => localStorage.getItem('kidsplay.progress.v1'));
  const steps = [
    ['first-play.touch.dog', journey.items[0], null],
    ['first-play.touch.bell', journey.items[1], null],
    ['first-play.listen.dog', journey.items[2], null],
    ['first-play.listen.earth', journey.items[3], null],
    ['first-play.place.dog', journey.items[4], journey.targets[0]],
    ['first-play.place.apple', journey.items[5], journey.targets[1]],
    ['first-play.cause-effect.fill-bucket', journey.items[6], null]
  ] as const;
  for (const [id, item, target] of steps) {
    await expect(surface).toHaveAttribute('data-activity-id', id);
    if (id === 'first-play.listen.dog') {
      await surface.getByRole('button', { name: journey.wrong, exact: true }).click();
      await expect(surface).toHaveAttribute('data-feedback', 'retry_in_place');
      await expect(surface).not.toHaveAttribute('data-feedback', 'retry_in_place');
    }
    await surface.getByRole('button', { name: item, exact: true }).click();
    if (target) await surface.getByRole('button', { name: target, exact: true }).click();
    await expect(surface).toHaveAttribute('data-feedback', /discovery|celebrate/);
    await surface.getByRole('button', { name: id === steps.at(-1)?.[0] ? journey.again : journey.next }).click();
  }
  await expect(surface).toHaveAttribute('data-activity-id', steps[0][0]);
  expect(await page.evaluate(() => localStorage.getItem('kidsplay.progress.v1'))).toBe(progressBefore);
  await expect(surface.getByRole('button', { name: journey.back })).toBeVisible();
});
