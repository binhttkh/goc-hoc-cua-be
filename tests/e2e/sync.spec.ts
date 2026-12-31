import { test, expect } from '@playwright/test';
import { pickGrade, passGate, mockSupabase, newDB } from './helpers';

test('đăng nhập bằng link email: phải đồng ý chính sách trước', async ({ page }) => {
  const db = newDB();
  await mockSupabase(page, db, false);
  await page.goto('/');
  await pickGrade(page, 2);
  await page.goto('/#cai-dat');
  await passGate(page);
  await page.fill('#acem', 'ba@example.com');
  await page.click('#acsend');
  await expect(page.locator('#acmsg')).toContainText('đồng ý');
  expect(db.otp).toEqual([]);
  await page.check('#acok');
  await page.click('#acsend');
  await expect(page.locator('#acmsg')).toContainText('Đã gửi link');
  expect(db.otp).toEqual(['ba@example.com']);
});

test('đã đăng nhập: tạo hồ sơ bé, đẩy tiến độ, nhận hồ sơ bé khác từ tài khoản', async ({ page }) => {
  const db = newDB();
  db.children.push({ id: 'c9-0000-0000-0000-000000000000', nickname: 'Na', grade: 5, kite: 2, created_at: '2026-01-01' });
  await mockSupabase(page, db, true);
  await page.goto('/');
  await pickGrade(page, 3);
  await page.goto('/#cai-dat');
  await passGate(page);
  await expect(page.locator('.pc:has-text("Đang đăng nhập")')).toBeVisible();
  await page.click('#acsync');
  await expect(page.locator('#acmsg')).toContainText('Đã đồng bộ');
  expect(db.children.length).toBe(2);
  const mine = db.children.find(c => c.nickname !== 'Na')!;
  expect(mine.grade).toBe(3);
  expect(db.child_state[mine.id].data.app).toBe('goc-hoc-cua-be');
  expect(mine.device_key).toMatch(/:p0$/);
  await page.click('#acsync');
  await expect(page.locator('#acmsg')).toContainText('Đã đồng bộ');
  expect(db.children.length).toBe(2);
  await page.click('#pchip');
  await expect(page.locator('.ppk')).toHaveCount(2);
  await expect(page.locator('.ppk:has-text("Na")')).toBeVisible();
});

test('xoá tài khoản cần khoá phụ huynh và xác nhận', async ({ page }) => {
  const db = newDB();
  await mockSupabase(page, db, true);
  await page.goto('/');
  await pickGrade(page, 3);
  await page.goto('/#cai-dat');
  await passGate(page);
  await page.locator('details.more:has(#acdel) summary').click();
  await page.click('#acdel');
  await page.click('[data-cf="y"]');
  await expect(page.locator('#acmsg')).toContainText('Đã xoá tài khoản');
  expect(db.deleted).toBe(true);
});

test('hai tab cùng đồng bộ lần đầu không tạo trùng hồ sơ', async ({ browser }) => {
  const db = newDB();
  const ctx = await browser.newContext();
  const a = await ctx.newPage();
  await mockSupabase(a, db, true);
  await a.goto('/');
  await pickGrade(a, 2);
  const b = await ctx.newPage();
  await mockSupabase(b, db, true);
  await Promise.all([a.reload(), b.goto('/')]);
  await a.waitForTimeout(2500);
  expect(db.children.length).toBe(1);
  await ctx.close();
});
