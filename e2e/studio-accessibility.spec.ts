import { expect, test, type Page } from '@playwright/test';
import { openCleanApp } from './helpers/childJourney';

test.use({
  viewport: { width: 360, height: 640 },
  reducedMotion: 'reduce'
});

async function openFractions(page: Page): Promise<void> {
  await page.getByLabel('Open child navigation').click();
  await page.getByRole('button', { name: 'Open practice activities' }).click();
  await page.getByRole('button', { name: 'Open Learn About' }).click();
  await page.getByRole('button', { name: 'Learn about Fractions' }).click();
  await page.getByRole('button', { name: /Make equal shares/ }).first().click();
  await expect(page.getByRole('dialog').locator('.studio')).toBeVisible();
}

test('fractions studio mode controls are keyboard operable with visible focus and reduced motion', async ({ page }) => {
  await openCleanApp(page);
  await openFractions(page);

  const dialog = page.getByRole('dialog');
  const explore = dialog.getByRole('button', { name: 'Explore', exact: true });
  const showMe = dialog.getByRole('button', { name: 'Show me', exact: true });
  const tryIt = dialog.getByRole('button', { name: 'Try it', exact: true });

  // Seed focus, then use real keyboard navigation and activation for the controls.
  await explore.focus();
  await page.keyboard.press('Tab');
  await expect(showMe).toBeFocused();
  await expect.poll(() => showMe.evaluate((element) => {
    const style = getComputedStyle(element);
    return style.outlineStyle !== 'none' && Number.parseFloat(style.outlineWidth) >= 2;
  })).toBe(true);

  await page.keyboard.press('Enter');
  await expect(showMe).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press('Tab');
  await expect(tryIt).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(tryIt).toHaveAttribute('aria-pressed', 'true');

  const transitionDuration = await tryIt.evaluate((element) => getComputedStyle(element).transitionDuration);
  expect(transitionDuration.split(',').every((duration) => Number.parseFloat(duration) === 0)).toBe(true);
});
