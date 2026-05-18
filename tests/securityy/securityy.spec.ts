import{ test ,expect} from "@playwright/test";
test.describe('security',{
tag:'@security'
},async()=>{

test.beforeEach( async({page})=>{
await page.goto('https://access-dev.swiftowl.ai/login');

await page.fill('#name','qcp1@cyberguard360.com');
await page.fill('#passwordField','Musu30@in');
await page.click('#submit');
});

test('security module' , async({page})=>{

 await test.step('click on the switch to manager',async()=>{
 await page.getByRole('link' , {name :'Switch to Manager'}).click();
});

await test.step('click on the security' , async()=>{
 await page.getByText('Security').click();
});

await test.step('fill new password and confirm password field' , async()=>{
 await page.locator('#newPassword').fill('Musu30@in');
 await page.locator('#confirmNewPassword').fill('Musu30@in');
});

await test.step('open and close MFA' , async()=>{
 await page.locator('#btn-mfa-enable').click();
 await page.getByRole('button' ,{name: 'Close'}).click();
});

await test.step('click on submit button and validate the password update successfully message' , async()=>{
 await page.locator('#submitSceuritySettings').click();
 await expect(page.getByText('Password updated successfully.')).toBeVisible();
});

await test.step('go to login page again and validate the password is work', async()=>{
 await page.goto('https://access-dev.swiftowl.ai/login');

await page.fill('#name','qcp1@cyberguard360.com');
await page.fill('#passwordField','Musu30@in');
await page.click('#submit');
await expect(page).toHaveURL('https://access-dev.swiftowl.ai/chat');
});
});



});