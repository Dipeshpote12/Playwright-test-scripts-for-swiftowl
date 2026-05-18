// import { test ,expect } from "@playwright/test";

// test.beforeEach(async ({ page }) => {
//   await page.goto('https://access-dev.swiftowl.ai/login');

//   await page.fill('#name','qcp1@cyberguard360.com');
//   await page.fill('#passwordField','Musu30@in');
//   await page.click('#submit');
// });

// test('read cookie' , async({page})=>{
    
// const cookies =
// await page.context().cookies();

// console.log(cookies);
// });

// test('add cookie', async({page})=>{
// await page.context().addCookies([
// {
//  name: 'token',
//  value: '12345',
//  domain: 'localhost',
//  path: '/'
// }
// ]);
// });

// test('read',async({page})=>{
//     await page.reload();
// const cookie = await page.context().cookies();

// console.log(cookie);

// });