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


//test for credit history module
test.describe('credit history' ,{
    tag : '@CreditHistoryPage'
},()=>{


test('credit History button module' , async({page})=>{
    await test.step('click on switch to manager', async()=>{
    await page.getByText('Switch to Partner').click();
    });

    await test.step('click on credit history and fill the details and click on apply button',async()=>{
    await page.getByText('Credit History').click();
    await page.locator('select[name="company"]').selectOption('CPR');
    await page.locator('select[name="type"]').selectOption('All');

    await page.fill("input[name='valid_from']", '2026-05-01');
    await page.fill("input[name='valid_to']", '2026-05-31');
    await page.locator('select[name="status"]').selectOption('Expired');
    await page.getByRole('button' ,{name: 'Apply'}).click();
    });

    await test.step('click on back to client button and validate the url' , async()=>{
    await page.getByRole('link',{name :'Back to Clients'}).click();
    await expect(page).toHaveURL('https://access-dev.swiftowl.ai/admin/clients/2079694b-623e-43e1-8201-221c2d04becb');
    //await page.getByRole('link',{name:'Reset'}).click();
});
});
});
});


