import { test ,expect } from "@playwright/test";

test.describe('Advisor',{
    tag:'@updateAdvisor'
},()=>{


  test.describe.configure({
    mode:'serial'
})
  //login 
test.beforeEach(async ({ page }) => {
  await page.goto('https://access-dev.swiftowl.ai/login');

  await page.fill('#name','qcp1@cyberguard360.com');
  await page.fill('#passwordField','Musu30@in');
  await page.click('#submit');
});

// updating  for exsiting Advisor 
test('Advisors module',async({page}) => {  

  await test.step('click on switch to manager',async()=>{
  await page.getByText('Switch to Manager').click();
  });

  await test.step('click on Advisor module',async()=>{
  await page.getByText('Advisors').click();
  });

  await test.step('search a existing Advisor',async()=>{
  await page.fill('#advisorSearch','Alpha');
  });

  await test.step('click on a existing user',async()=>{
  await page.getByText('Alpha').click();
  });

  await test.step('click on edit button',async()=>{
   //await page.getByText('Keystone').click();
  await page.click('#editBtn');
  });

  await test.step('click on search field in assign to group and fill the data',async()=>{
  await page.fill('#searchGroups','rocky');
  });

  await test.step('click on checkbox',async()=>{
  await page.getByRole('checkbox', { name: 'rocky' }).check();
  });

  await test.step('click on search field in assign to user and fill the data',async()=>{
  await page.fill('#searchUsers','CPQ 1');
  });

   
  
  await test.step('click on checkbox',async()=>{
  await page.getByRole('checkbox', { name: 'CPQ 1' }).check();
  });

  await test.step('click on save button',async()=>{
  await page.getByRole('button', { name: 'Save'}).click();
  });

  await test.step('validate advisor message is display successfully',async()=>{
  await expect(page.getByText('Advisor assignments updated')).toBeVisible();
  });

  await test.step('refresh the advisor module',async()=>{
  await page.locator('a[href="/settings/advisors/6f3be78d-fa57-441d-a28b-b273adff413a" ]').click();
  });

  await test.step('validate the advisor is displayed successfull in Advisor list',async()=>{
  await expect(page.locator('#advisorList')).toContainText('Alpha');
  });

  
});  //await page.click('#discardBtn'); 
});
