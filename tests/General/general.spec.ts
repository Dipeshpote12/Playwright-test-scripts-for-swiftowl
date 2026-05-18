import { test ,expect} from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();
test.describe('general', {

  tag: '@generalmodule'

}, () => {


test.beforeEach(async ({ page }) => {
  await page.goto('https://access-dev.swiftowl.ai/login');

  await page.fill('#name','qcp1@cyberguard360.com');
  await page.fill('#passwordField','Musu30@in');
  await page.click('#submit');
});




  test('general module', async ({ page }) => {

    await test.step('click on manager mode', async () => {

      await page.getByRole('link', {
        name: 'Switch to Manager'
      }).click();

    });

    await test.step('Navigate to General Page', async () => {

      await page.getByText('General').click();

    });

    await test.step('Edit Profile', async () => {

      await page.locator('#edtGeneralButton').click();

    });

    await test.step('Fill Form', async () => {

      await page.fill('#role', 'own');

    });

    await test.step('Save Form', async () => {

      await page.click('#submitGeneralButton');

    });

    await test.step('profile update text is visible', async () => {

      await expect(
        page.getByText('Profile updated successfully.')
      ).toBeVisible();

    });

  });

});