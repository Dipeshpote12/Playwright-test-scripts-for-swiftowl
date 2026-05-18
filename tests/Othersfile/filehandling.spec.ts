// import { test, expect } from '@playwright/test';
// import * as fs from 'fs';

// test('upload and download', async ({ page }) => {

//   await page.goto('https://demoqa.com/upload-download');

//   // Upload first file
//   await page.locator('#uploadFile').setInputFiles([
//     {
//       name: 'file1.txt',
//       mimeType: 'text/plain',
//       buffer: Buffer.from('Hello Playwright')
//     }
//   ]);

//   await expect(page.locator('#uploadedFilePath'))
//     .toContainText('file1.txt');

//   // Upload second file
//   await page.locator('#uploadFile').setInputFiles([
//     {
//       name: 'file2.txt',
//       mimeType: 'text/plain',
//       buffer: Buffer.from('Hello')
//     }
//   ]);

//   await expect(page.locator('#uploadedFilePath'))
//     .toContainText('file2.txt');

//   // Download file
//   const downloadPromise = page.waitForEvent('download');

//   await page.locator('#downloadButton').click();

//   const download = await downloadPromise;

//   const path = 'D:/playwright/tests/sampleFile.jpeg';

//   await download.saveAs(path);

//   // Verify file exists
//   expect(fs.existsSync(path)).toBeTruthy();

// });