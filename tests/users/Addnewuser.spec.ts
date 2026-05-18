import { test, expect } from '@playwright/test';

//code for login page

test.beforeEach(async ({ page }) => {
  await page.goto('https://access-dev.swiftowl.ai/login');

  await page.fill('#name','qcp1@cyberguard360.com');
  await page.fill('#passwordField','Musu30@in');
  await page.click('#submit');
});

test.describe('users ',{
  tag:'@user'
},()=>{


 test.describe.configure({
  mode :'serial'
 })


//code for users module for create a new user
test.describe('create new user @create new user' ,()=>{
 
 

test('users module',async({page})=>{
  await test.step('click on the manager mode', async()=>{
  await page.getByRole('link' , {name :'Switch to Manager'}).click();
  });

  await test.step('click on the user', async()=>{
  await page.getByText('Users').click();
  });
  // await page.locator('#addUserButton').click();
  // await page.locator('#addUserButton').click();
  await test.step('click on the add user', async()=>{
  await page.getByRole('button',{name: 'Add User'}).click();
  });

  await test.step('fill the username field', async()=>{
  await page.fill('#user_name','sham');
  });

  await test.step('fill the email field' , async()=>{
  const random = Date.now();
   await page.fill(
  '#user_email',
  `test${random}@gmail.com`
  
);
  });

  await test.step('click on the user type and select option', async()=>{
  await page.click('#user_type');
 await page.selectOption('select[id="user_type"]', 'Manager');
  });

await test.step('fill the token assign button field and click on the active checkbox',async()=>{
 await page.fill('#token_assigned','880');
 await page.click('#active_checkbox');
});

await test.step('select all groups and advisor and click on save button',async()=>{
 await page.click('#selectAllGroups');
 await page.click('#selectAllAdvisors');
 await page.click('#saveBtn');
});

await test.step('validate the message user is created successfully displayed successfully',async()=>{
 await expect(page.getByText('User created successfully')).toBeVisible();
});
// await page.reload();
 //await expect(page.getByText('Ram',{ exact: true })).toBeVisible();
 //await page.click('#discardBtn');

// await page.reload();
await test.step('validate the user is display in user list',async()=>{
await page.getByRole('link', { name: 'Users' }).click();
await expect(page.locator('#userList')).toContainText('sham');
});

});
});
});