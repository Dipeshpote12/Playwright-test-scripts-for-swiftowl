import {test , expect } from "@playwright/test";

test.describe('groups',{
  tag:'@New Group'
},()=>{
//login page automation code
test.beforeEach(async ({ page }) => {
  await page.goto('https://access-dev.swiftowl.ai/login');

  await page.fill('#name','qcp1@cyberguard360.com');
  await page.fill('#passwordField','Musu30@in');
  await page.click('#submit');
});


test('create new group',async({page})=>{

await test.step('click on switch to manager',async()=>{
await page.getByRole('link' , {name :'Switch to Manager'}).click();
});

await test.step('click on the group',async()=>{
 await page.getByText('Groups').click();
 });

 await test.step('click on create to new group',async()=>{
 await page.locator('button[onclick="prepareNewGroup()"]').click();
 });

await  test.step('fill the group name',async()=>{
  await page.locator('#groupName').fill('rockstar');
 //const name = Date.now();
 //await page.fill('#groupName', `Group_${name}`);
 });

await test.step('fill the group description',async()=>{
  await page.getByPlaceholder('Add a short description about this group...').fill('description about the group')
});

await test.step('click on user search field and search a user and check the checkbox',async()=>{
 await page.getByPlaceholder('Search users...').fill('P ttes');
 await page.getByRole('checkbox',{name:'P ttes'}).check();
 });

 await test.step('search a Advisor and check the checkbox', async()=>{
 await page.fill('#advisorSearch','Alpha');
 await page.getByRole('checkbox',{name:'Alpha'}).check();
 });

 await test.step('select a advisor category and advisor archetype',async()=>{
 await page.locator('#advisorCategory').selectOption({ label: 'All Categories' });
 await page.locator('#advisorArchetype').selectOption({ label: 'All Archetypes' });
 await page.click('#saveBtn');
 });
 
 await page.click('#saveBtn');
 //await page.locator('a[href="/settings/groups/6f3be78d-fa57-441d-a28b-b273adff413a" ]').click(); await page.reload();
 });
 //await expect(page.locator('#groupsListContainer')).toContainText('Group_');
 
 

});
