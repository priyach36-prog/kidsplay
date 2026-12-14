import { expect, test } from '@playwright/test';
test.use({ viewport: { width: 360, height: 640 }, reducedMotion: 'reduce' });
test('supervised Hindi pilot completes seven activities using original interaction engines', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.getByLabel('Open child navigation').click();
  await page.getByRole('button', { name: 'Open practice activities' }).click();
  await page.getByRole('button', { name: 'Start Hindi First Play pilot' }).click();
  const surface = page.locator('[data-first-play-locale="hi-IN"]');
  await expect(surface).toBeVisible();
  await page.getByRole('button', { name: 'आवाज़ बंद करें' }).click();
  const progressBefore = await page.evaluate(() => localStorage.getItem('kidsplay.progress.v1'));
  const steps = [
    ['first-play.touch.dog', 'कुत्ता', null],
    ['first-play.touch.bell', 'घंटी', null],
    ['first-play.listen.dog', 'कुत्ता', null],
    ['first-play.listen.earth', 'पृथ्वी', null],
    ['first-play.place.dog', 'कुत्ता', 'कुत्ते की जगह'],
    ['first-play.place.apple', 'सेब', 'सेब की जगह'],
    ['first-play.cause-effect.fill-bucket', 'खाली बाल्टी', null]
  ] as const;
  for (const [id, item, target] of steps) {
    await expect(surface).toHaveAttribute('data-activity-id', id);
    if (id === 'first-play.listen.dog') {
      await surface.getByRole('button', { name: 'गाय', exact: true }).click();
      await expect(surface).toHaveAttribute('data-feedback', 'retry_in_place');
      await expect(surface).not.toHaveAttribute('data-feedback', 'retry_in_place');
    }
    await surface.getByRole('button', { name: item, exact: true }).click();
    if (target) await surface.getByRole('button', { name: target, exact: true }).click();
    await expect(surface).toHaveAttribute('data-feedback', /discovery|celebrate/);
    await surface.getByRole('button', { name: id === steps.at(-1)?.[0] ? 'फिर खेलें' : 'आगे' }).click();
  }
  await expect(surface).toHaveAttribute('data-activity-id', steps[0][0]);
  expect(await page.evaluate(() => localStorage.getItem('kidsplay.progress.v1'))).toBe(progressBefore);
  await expect(surface.getByRole('button', { name: 'वापस' })).toBeVisible();
});
