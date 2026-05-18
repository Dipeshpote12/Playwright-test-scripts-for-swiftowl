import {test , expect } from '@playwright/test';

test.describe('login' , {
    tag :'@login with different scenarios'
},()=>{
    test.describe.configure({
        mode :'parallel'
    })

test('login' , async({page})=>{
await page.goto('https://access-dev.swiftowl.ai/login');

await page.fill('#name','qcp1@cyberguard360.com');
await page.fill('#passwordField','Musu30@in');
await page.click('#submit');
});

test('login with invalid data' , async({page})=>{
    await page.goto('https://access-dev.swiftowl.ai/login');

await page.fill('#name','rahul@gmail.com');
await page.fill('#passwordField','Data@in');
await page.click('#submit');
await expect(page.getByText('Invalid username or password')).toBeVisible();
})

test('login with valid email and invalid password' , async({page})=>{
    await page.goto('https://access-dev.swiftowl.ai/login');

await page.fill('#name','qcp1@cyberguard360.com');
await page.fill('#passwordField','ram234');
await page.click('#submit');
await expect(page.getByText('Invalid username or password')).toBeVisible();
})

test('Verify login with invalid email and valid password' , async({page})=>{
    await page.goto('https://access-dev.swiftowl.ai/login');

await page.fill('#name','Sham123@gmail.com');
await page.fill('#passwordField','Musu30@in');
await page.click('#submit');
await expect(page.getByText('Invalid username or password')).toBeVisible();
})


 test('Validation popup test', async ({ page }) => {

  await page.goto('https://access-dev.swiftowl.ai/login');

  // Store locator first
  const emailField = page.locator('#name');

  // Click submit
  await page.click('#submit');

  // Read HTML5 validation message
  const message = await emailField.evaluate(
    el => (el as HTMLInputElement).validationMessage
  );

  console.log(message);

  expect(message).toContain('Please fill out this field.');
});
});