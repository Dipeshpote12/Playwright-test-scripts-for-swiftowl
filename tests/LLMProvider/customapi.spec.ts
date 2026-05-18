import{test , expect} from "@playwright/test";

test.describe('custom api',{
  tag:'@custom  Api'
}, async()=>{})
test.beforeEach(async({page})=>{
 await page.goto('https://access-dev.swiftowl.ai/login');

  await page.fill('#name','qcp1@cyberguard360.com');
  await page.fill('#passwordField','Musu30@in');
  await page.click('#submit');
});

//this test is for the custom Api the Api key and provider are not there so i can create a custom Api 
test('Add custom module', async ({page})=>{
 
await test.step('click on the manager mode',async()=>{ 
 await page.getByRole('link' , {name :'Switch to Manager'}).click();
});

await test.step('click on LLM providers', async()=>{
 await page.getByText('LLM Providers').click();
});

await test.step('click on add custom module', async()=>{
 await page.getByText('Add Custom Model').click();
});
await test.step('select a option in dropdown',async()=>{
 await page.locator('#provider').selectOption({label:'Google'});
 //await page.locator
});
});