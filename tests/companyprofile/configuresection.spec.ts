import {test ,expect} from "@playwright/test";
//company profile module

test.describe('Company profile configure',{
  tag:'@Configurebutton'
},async()=>{
test.describe.configure({
  mode:'serial'
})

test.beforeEach(async ({page})=>{
  await page.goto('https://access-dev.swiftowl.ai/login');

  await page.fill('#name','qcp1@cyberguard360.com');
  await page.fill('#passwordField','Musu30@in');
  await page.click('#submit');
});  

test('configure button', async({page})=>{

await test.step('click on switch to manager',async()=>{
await page.getByText('Switch to Manager').click(); 
});

await test.step('click on a company profile' , async()=>{
await page.getByText('Company Profile').nth(1).click();  // secound
}); 
//await page.getByText('Configure').click();
await test.step('click on the configure link' , async()=>{
const configure = page.locator('.chat-item[data-tab="configure"]').first();
await configure.waitFor({ state: 'visible' });
await configure.scrollIntoViewIfNeeded();
await configure.click();
});

await test.step('fill the field content it releted to Al ML And description', async()=>{
await page.locator('#desc').fill('content it releted to AI/ML');
await page.locator('#info').fill('description');
});

//await page.getByText('Add File').click();
// await page.getByRole('button',{name:' Refresh Knowledge'}).click();
// await page.getByRole('button',{name:'Yes'}).click();
await test.step('click on the conform button and validate the url' , async()=>{
await page.click('#configureSubmitBtn');
await expect(page).toHaveURL('https://access-dev.swiftowl.ai/admin/settings/company/6f3be78d-fa57-441d-a28b-b273adff413a');
});
});
});