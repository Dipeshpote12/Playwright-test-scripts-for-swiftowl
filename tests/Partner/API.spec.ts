import{test , expect} from '@playwright/test';

test.describe('Partner Module Tests',{
    tag: '@Partner'
}, () => {

test.describe.configure({
        mode: 'parallel'
    });


test.beforeEach( async({page})=>{
await page.goto('https://access-dev.swiftowl.ai/login');

await page.fill('#name','qcp1@cyberguard360.com');
await page.fill('#passwordField','Musu30@in');
await page.click('#submit');
});

test.describe('API',{
    tag:'@APIConfiguration'
},()=>{


test('API Configuration' , async({page})=>{
    await page.getByText('Switch to Partner').click();
    await expect(page).toHaveURL('https://access-dev.swiftowl.ai/admin/clients/2079694b-623e-43e1-8201-221c2d04becb');
    await page.getByText('API Configuration').click();
    await page.locator('select[data-slot="1"]').selectOption('3. Chat Arbiter');
    await page.locator('select[data-slot="2"]').selectOption('2. Chat Validator');
     await page.locator('select[data-slot="3"]').selectOption('2. Chat Validator');
     await page.locator('#saveOrderBtn').click({force : true});
     await expect(page).toHaveURL('https://access-dev.swiftowl.ai/admin/partner/2079694b-623e-43e1-8201-221c2d04becb/llm_providers');
     await page.getByText('Back to Clients').click();
    await expect(page).toHaveURL('https://access-dev.swiftowl.ai/admin/clients/2079694b-623e-43e1-8201-221c2d04becb');
});
});
});