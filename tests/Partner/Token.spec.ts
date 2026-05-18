import{test , expect} from '@playwright/test';

test.describe('Partner Module Tests of Token button',{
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

test.describe('Token',{
    tag :'@TokenUsuage'
},()=>{

test('Token Usuage Button module' , async({page})=>{

    await test.step('click on the switch to manager',async()=>{
    await page.getByText('Switch to Partner').click();
    });
    
    await test.step('click on token usage button and validate the url' , async()=>{
    await page.getByText('Token Usage').click();
    await expect(page).toHaveURL('https://access-dev.swiftowl.ai/admin/partner/2079694b-623e-43e1-8201-221c2d04becb/token-usage');
    });

    await test.step('fill the details and click on the apply button' , async()=>{
    await page.locator('#companySelect').selectOption('CPR');
    await page.locator('#userSelect').selectOption('Alpha');
    await page.fill("input[name='start']",'2026-05-01');
    await page.fill("input[name='end']",'2026-05-01');
    await page.getByText('Apply').click();
    });
    //await page.getByRole('link',{name :'Reset'}).click();
    await test.step('click on back to client button and validate the url' , async()=>{
    await page.getByRole('link',{name:'Back to Clients'}).click();
    await expect(page).toHaveURL('https://access-dev.swiftowl.ai/admin/clients/2079694b-623e-43e1-8201-221c2d04becb');
    });
});
});
});

