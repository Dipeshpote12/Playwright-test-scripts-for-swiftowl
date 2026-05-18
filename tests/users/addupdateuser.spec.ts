import { test, expect } from '@playwright/test';

//code for login page

test.beforeEach(async ({ page }) => {
  await page.goto('https://access-dev.swiftowl.ai/login');

  await page.fill('#name','qcp1@cyberguard360.com');
  await page.fill('#passwordField','Musu30@in');
  await page.click('#submit');
});

test.describe('users @users',()=>{


 test.describe.configure({
  mode :'serial'
 })



test.describe('check and update exesting user',{  
  tag :'@check and update exesting user'},
  ()=>{



test('for validating add update  user', async({page})=>{

await test.step('click on switch to manager',async()=>{
await page.getByRole('link' , {name :'Switch to Manager'}).click();
});

await test.step('click on user',async()=>{
await page.getByText('Users').click();
});

await test.step('click on search field and fill the data click on the user',async()=>{
await page.locator('#searchUsers').fill('ruse 1');
await page.getByText('ruse 1').click();
});

await test.step('click on the edit button' , async()=>{
await page.locator('#editBtn').click();
});

await test.step('fill the username and email', async()=>{
await page.fill('#user_name','ruse 1');
await page.fill('#user_email','ers1u@qw.com');
});

await test.step('select user type and fill tokrn assign check the active checkbox',async()=>{
await page.locator('#user_type').selectOption({label:'Manager'});

await page.locator('#token_assigned').fill('998');
await page.locator('#active_checkbox').check();
});

await test.step('click on ok button and set the password', async()=>{
await page.getByText('ok').click();
await page.click('#radio_set_password');
await page.fill('#user_password','12345');
});

await test.step('search a group and check the checkbox',async()=>{
await page.fill('#searchGroups','rocky');
await page.getByRole('checkbox',{name: 'rocky'}).check();
});

await test.step('search a advisor and check the checkbox' , async()=>{
await page.fill('#advisorSearch','Alpha');
await page.getByRole('checkbox',{name: 'Alpha'}).check();
});

await test.step('select a advidor category and advidor archetype and click on save button', async()=>{
await page.locator('#advisorCategory').selectOption('Data & AI');
await page.locator('#advisorArchetype').selectOption({label:'Maverick'});
await page.locator('#saveBtn').click({button:'left'});
});

await test.step('validate the user update successfully message', async()=>{
await expect(page.getByText('User updated successfully')).toBeVisible();
});

});
});
});

