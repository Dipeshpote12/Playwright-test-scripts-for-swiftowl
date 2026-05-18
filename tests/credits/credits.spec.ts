import{test , expect ,devices} from '@playwright/test';

// const device = devices[''];

// test.use({
//   ...device
// });
test.beforeEach(async ({ page }) => {
  await page.goto('https://access-dev.swiftowl.ai/login');

  await page.fill('#name','qcp1@cyberguard360.com');
  await page.fill('#passwordField','Musu30@in');
  await page.click('#submit');
});

test.describe('credits' ,{
  tag:'@credit'
},()=>{


test('credit module',async({page})=>{
await test.step('click to manager button', async()=>{
await page.getByText('Switch to Manager').click();
});

await test.step('click on credit module', async()=>{
await page.click('a[href="/admin/credits/6f3be78d-fa57-441d-a28b-b273adff413a"]');
});

await await test.step('validate the url', async()=>{
await expect(page).toHaveURL('https://access-dev.swiftowl.ai/admin/credits/6f3be78d-fa57-441d-a28b-b273adff413a');
});

await test.step('click on a export excel button',async()=>{
await page.getByRole('button', { name: 'Export Excel' }).click(); 
});

await test.step('click on Credit Usage button',async()=>{
await page.click('#showTokens');
});
  //  await page.getByRole('textbox',{name:'username'}).click();
await test.step('select user', async()=>{  
await page.getByRole('combobox').click();
await page.locator('select[name="username"]').selectOption('CPQ 1');
});

await test.step('select start date',async()=>{
await page.fill("input[name='start']", '2026-05-01');         
});

await test.step('select end date', async()=>{
await page.locator('[name="end"]').fill('2026-05-14');
});
//await page.getByText('Apply').click();

await test.step('click on apply button' , async()=>{
await page.getByRole('button',{name:'Apply'}).click();
});

await test.step('click on a export excel button', async()=>{
await page.getByRole('button', { name: 'Export Excel' }).click();
});
});
});