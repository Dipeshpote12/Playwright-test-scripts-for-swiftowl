import { test, expect } from '@playwright/test';

test.beforeEach('login page', async ({ page }) => {

  await page.goto('https://access-dev.swiftowl.ai/login');

  await page.fill('#name', 'qcp1@cyberguard360.com');

  await page.fill('#passwordField', 'Musu30@in');

  await page.click('#submit');

});

test('upload multiple real files', async ({ page }) => {

  // Start chat
  await page.locator('#startChatBtn').click();

  // Upload multiple files
  await page.locator('#chatFileInput').setInputFiles([
    'D:/playwright/test-data/file1.txt',
  
  ]);

  // Optional verification
  await expect(page.locator('text=file1.txt'))
    .toBeVisible();

  

});