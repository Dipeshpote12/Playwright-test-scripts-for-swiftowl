import {test ,expect} from "@playwright/test";
//company profile module
test.describe('create company profile',{
  tag:'@Company profile'
},async()=>{
test.beforeEach(async ({page})=>{
  await page.goto('https://access-dev.swiftowl.ai/login');

  await page.fill('#name','qcp1@cyberguard360.com');
  await page.fill('#passwordField','Musu30@in');
  await page.click('#submit');
});  

test('company profile create', async({page})=>{ 

await test.step('click on switch to manager', async()=>{
await page.getByText('Switch to Manager').click();
});

await test.step('click on company profile' , async()=>{
await page.getByText('Company Profile').nth(1).click();  // secound
});

await test.step('fill the compnay name field', async()=>{
await page.locator('#companyName').fill('CGC1Q');
});

await test.step('fill the description field', async()=>{
await page.locator('#shortDescription').fill('the company are working on ai');
});

await test.step('click on recreate company profile', async()=>{
await page.getByText('Re-Create Profile').click();
});

await test.step('click on the radio button',async()=>{
await page.locator('#createContext').check();
});

await test.step('click on the continue button', async()=>{
await page.click('#startQuestionnaire');
});

await test.step('company name',async()=>{
  await page.locator('#shortDescription').fill('CGC1Q');
})

await test.step('short description' , async()=>{
  await page.locator('#shortDescription').fill('the company are working on ai');
});

await test.step('fill the extra context', async()=>{
await page.locator('#extraContext').fill('target the market of AL/ML');
});

await test.step('click on the submit button with check the validation',async()=>{
await page.locator('#submitContext').click();
await expect(page).toHaveURL('https://access-dev.swiftowl.ai/admin/settings/company/6f3be78d-fa57-441d-a28b-b273adff413a')
});
// await page.getByRole('button', {name:'+ Add Files'}).setInputFiles([
//     'D:/playwright/test-data/file1.txt',]);
await test.step('click on the continue button and check the validation', async()=>{
await page.locator('button[onclick="submitReferences()"]').click();
await expect(page.getByText('Company profile updated successfully.')).toBeVisible();
});

});
});
