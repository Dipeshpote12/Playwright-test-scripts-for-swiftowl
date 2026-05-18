import{ test , devices} from "@playwright/test";

test.use({
    ...devices['iPhone 15 Plus landscape']
})


test.describe('mobile test',{
    tag: '@iphone 15 plus landscape'
},async()=>{
test('login test on iphone' , async({page})=>{
await page.goto('https://access-dev.swiftowl.ai/login');

await page.fill('#name','qcp1@cyberguard360.com');
await page.fill('#passwordField','Musu30@in');
await page.click('#submit');
});
});