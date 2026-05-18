import {test , expect } from "@playwright/test";
test.describe('update group',{
  tag:'@update Group'
}, async()=>{
//login page automation code
test.beforeEach(async ({ page }) => {
  await page.goto('https://access-dev.swiftowl.ai/login');

  await page.fill('#name','qcp1@cyberguard360.com');
  await page.fill('#passwordField','Musu30@in');
  await page.click('#submit');
});

//group module code for to check and update existing group
test('group module', async({page}) => { 

 await test.step('click on switch to manager module' , async()=>{
 await page.getByRole('link' , {name :'Switch to Manager'}).click();
});

await test.step('click on the group',async()=>{
 await page.getByText('Groups').click();
 });

 await test.step('click on the search field and search a existing group and click',async()=>{
 await page.fill('#groupSearch','rocky');
 await page.getByText('rocky').click();
});

await test.step('click on the edit button and fill a group name feild',async()=>{
 await page.click('#editBtn');
 await page.fill('#groupName','rocky');
});

await test.step('search a user and check the checkbox' , async()=>{
 await page.getByPlaceholder('Search users...').fill('CMQ 1');
 await page.getByRole('checkbox',{name:'CMQ 1'}).check();
});

await test.step('click on the advisor field and search a advisor and check the checkbox' , async()=>{
 await page.fill('#advisorSearch','Aegis');
 await page.getByRole('checkbox',{name:'Aegis'}).check();
});

await test.step('select a advisorCategory and advisorArchetype dropdown and click on the save button',async()=>{
 await page.locator('#advisorCategory').selectOption({ label: 'Analyst' });
 await page.locator('#advisorArchetype').selectOption({ label: 'Artist' });
 await page.click('#saveBtn');
});
});
});