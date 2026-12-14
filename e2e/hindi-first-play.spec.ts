import { expect, test } from '@playwright/test';
test.use({ viewport: { width: 360, height: 640 }, reducedMotion: 'reduce' });
test('production hides unreviewed regional pilots', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Open child navigation').click();
  await page.getByRole('button', { name: 'Open practice activities' }).click();
  await expect(page.getByRole('button', { name: 'Start Hindi First Play pilot' })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Start Bengali First Play pilot' })).toHaveCount(0);
});
