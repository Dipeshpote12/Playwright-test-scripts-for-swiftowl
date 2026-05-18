import { test ,expect } from "@playwright/test";

 test.describe('create new Advisor',{
  tag:'@CreatenewAdvisor'
},async()=>{

test.beforeEach(async ({ page }) => {
  await page.goto('https://access-dev.swiftowl.ai/login');

  await page.fill('#name','qcp1@cyberguard360.com');
  await page.fill('#passwordField','Musu30@in');
  await page.click('#submit');
});


test('create new advisor', async({page})=>{ 

await test.step('switch to manager' , async()=>{
 await page.getByText('Switch to Manager').click();
});

await test.step('click on Advisors ' , async()=>{
await page.getByText('Advisors').click();
});

await test.step('click on create new ' , async()=>{
await page.getByText('Create New Advisor').click();
});

await test.step('check wether expected url' , async()=>{
await expect(page).toHaveURL('https://access-dev.swiftowl.ai/persona/6f3be78d-fa57-441d-a28b-b273adff413a');
});

await test.step('fill the personal name field', async()=>{
await page.fill('#personaName','shamm');
});

await test.step('fill personal description field', async()=>{
await page.fill('#personaDesc','AI/ML');
});

await test.step('fill Strategy feild', async()=>{
await page.getByPlaceholder('e.g., Strategy').fill('Analyst');
});

await test.step('fill the Visionary field' , async()=>{
await page.getByPlaceholder('e.g., Visionary').fill('Builder');
});

await test.step('fill inspired by field', async()=>{
await page.fill('#inspired_by','Arianna Huffington, ');
});

await test.step('fill additional info field', async()=>{
await page.fill('#additionalInfo','inspired by alebert');
});

await test.step('click on the radio button' , async()=>{
await page.click('#optProvideContext');
});

await test.step('click on the continue button' , async()=>{
await page.click('#continueId');
});

await test.step('fill the provide additional context field and click on a continue button' , async()=>{
await page.fill('#manualContextInput','the specialist in AI/ML');
await page.click('#ContextContinueBtn');
});

await test.step('click on the continue button' , async()=>{
await page.getByRole('button', { name: 'Continue' }).click(); 
});
//await expect(continueBtn).toBeVisible({ timeout: 30000 }); // waits max 30s

await test.step('click on the select all group' , async()=>{
await page.locator('#selectAllGroupsChk').check(); 
});

await test.step('click on the select all user and click on the save button', async()=>{
await page.locator('#selectAllUsersChk').click();
await page.getByText('Save').click();
});
});
});