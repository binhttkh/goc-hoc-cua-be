import { test, expect } from '@playwright/test';
import { pickGrade, passGate } from './helpers';

test('mở app: chọn lớp, màn Hôm nay, làm bài từng câu một, màn hoàn thành', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto('/');
  await pickGrade(page, 1);
  await expect(page.locator('.today')).toBeVisible();
  await expect(page.locator('.mt')).toHaveCount(3);
  await page.locator('.mt').first().click();
  await expect(page.locator('.ex.one')).toBeVisible();
  const n = await page.locator('.od').count();
  for (let k = 0; k < n; k++) {
    await page.locator(`.od[data-qi="${k}"]`).click();
    if (await page.locator('.opts button').count()) await page.locator('.opts button').first().click();
    else if (await page.locator('.qa input').count()) await page.locator('.qa input').first().fill('5');
  }
  await page.locator('#submit').first().click();
  if (await page.locator('#submit[data-sure]').count()) await page.locator('#submit').first().click();
  await expect(page.locator('#donev')).toBeVisible();
  // dòng bài đã xong trong Mục lục không được phình ra phủ màn hình (trước đây trùng lớp CSS với hộp kết quả)
  await page.locator('#dsee').click();
  const fin = page.locator('.toc .it.done').first();
  if (await fin.count() && await fin.isVisible()) expect((await fin.boundingBox())!.height).toBeLessThan(120);
  expect(errors).toEqual([]);
});

test('khoá phụ huynh, báo cáo tuần, cài đặt', async ({ page }) => {
  await page.goto('/');
  await pickGrade(page, 3);
  await page.goto('/#phu-huynh');
  await expect(page.locator('.gate')).toBeVisible();
  await passGate(page);
  await expect(page.locator('.rep')).toBeVisible();
  await page.goto('/#cai-dat');
  await page.click('[data-fs="l"]');
  await expect(page.locator('html')).toHaveAttribute('data-fs', 'l');
});

test('thi thử có giờ, không có gợi ý', async ({ page }) => {
  await page.goto('/');
  await pickGrade(page, 4);
  await page.goto('/#lich-on-thi');
  await page.click('#exgo');
  await expect(page.locator('#etime')).toBeVisible();
  await expect(page.locator('[data-hint]')).toHaveCount(0);
  await page.locator('#submit').first().click();
  await expect(page.locator('.dsc')).toBeVisible();
});

test('trang chính sách quyền riêng tư', async ({ page }) => {
  await page.goto('/privacy.html');
  await expect(page.locator('h1')).toHaveText('Chính sách quyền riêng tư');
});
