import { expect, test } from '@playwright/test';
test('browser install manifest, offline reload and parent resources', async ({ page, context, request }, testInfo) => {
  test.setTimeout(120_000);
  const base = testInfo.project.use.baseURL!;
  const manifestResponse = await request.get(new URL('manifest.webmanifest', base).href);
  expect(manifestResponse.ok()).toBe(true);
  const manifest = await manifestResponse.json();
  expect(manifest.display).toBe('standalone');
  expect(manifest.start_url).toBe('./');
  for (const icon of manifest.icons) {
    const response = await request.get(new URL(icon.src, base).href);
    expect(response.ok()).toBe(true);
    expect((await response.body()).subarray(0,8).toString('hex')).toBe('89504e470d0a1a0a');
  }
  await page.goto(new URL('parents.html',base).href);
  await expect(page.getByRole('status')).toContainText('Offline files ready',{timeout:90_000});
  await page.getByRole('link',{name:'Help build KidsPlay (adults)'}).click();
  await expect(page.getByRole('heading',{name:'Help build KidsPlay'})).toBeVisible();
  await expect(page.getByRole('link',{name:'Choose a beginner issue'})).toHaveAttribute('href','https://github.com/sahnishant/kidsplay/contribute');
  await expect(page.locator('form')).toHaveCount(0);
  await page.getByRole('link',{name:'Parents and teachers',exact:true}).click();
  await page.getByRole('link',{name:'Play KidsPlay'}).click();
  await expect(page.getByRole('heading',{name:'Forest Explorer Trail'})).toBeVisible();
  await page.evaluate(() => localStorage.setItem('kidsplay.synthetic-offline-test', 'retained'));
  await context.setOffline(true);
  try {
    await page.reload();
    expect(await page.evaluate(() => localStorage.getItem('kidsplay.synthetic-offline-test'))).toBe('retained');
    const range = await page.evaluate(async url => {
      const response = await fetch(url, { headers: { Range: 'bytes=0-7' } });
      return { status: response.status, bytes: (await response.arrayBuffer()).byteLength };
    }, new URL('icon-192.png',base).href);
    expect(range).toEqual({status:206,bytes:8});
    await expect(page.getByRole('heading',{name:'Forest Explorer Trail'})).toBeVisible();
    await page.getByLabel('Open child navigation').click();
    await page.getByRole('button',{name:'Open practice activities'}).click();
    await page.getByRole('button',{name:'Start First Play sampler'}).click();
    await page.getByRole('button',{name:'Dog',exact:true}).click();
    await expect(page.locator('[data-first-play-mode="first_play"]')).toHaveAttribute('data-feedback','discovery');
    await page.goto(new URL('contribute.html',base).href);
    await expect(page.getByRole('heading',{name:'Help build KidsPlay'})).toBeVisible();
    await page.goto(new URL('privacy.html',base).href);
    await expect(page.getByRole('heading',{name:'Information stored on your device'})).toBeVisible();
  } finally { await context.setOffline(false); }
});
