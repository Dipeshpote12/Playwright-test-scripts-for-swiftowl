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

test.describe('ADD Client',{
    tag:'@ADDClient'
},()=>{


test('Add User in Partner' , async({page})=>{

    await test.step('click on switch to partner',async()=>{
    await page.getByText('Switch to Partner').click();
    });

    
    await expect(page).toHaveURL('https://access-dev.swiftowl.ai/admin/clients/2079694b-623e-43e1-8201-221c2d04becb');
    await page.locator('img[src="/static/images/add_client.png"]').click();
    const random = Date.now();
    const companyName = `user${random}`;
    await page.fill('#company_name', companyName);
    await page.locator('#company_credits').fill('1000'); 
    await page.locator('#company_active').check();
    await page.locator('#use_root_llms').check();
    await page.locator('#company_can_select_models').check();
    await page.locator('#admin_name').fill('new manager');
    const email = Date.now();
    await page.fill('#admin_email' , `test${email}@gmail.com`);
    await page.locator('#radio_send_invite').check();
   // await page.locator('#nextStepBtn').click(); //next button in bottom
    await page.locator('#nextStepBtnTop').click(); //next button in top
    await page.locator('#companyAdvisorSearch').fill('Aegis');
    await page.locator('#companyAdvisorCategory').selectOption('All Categories');
    await page.locator('#companyAdvisorArchetype').selectOption('All Archetypes');
   // await page.locator('#prevStepBtnTop').click(); // this the previous button
    await page.locator('#saveCompanyBtnTop').click();
    //await expect(page.getByText('created successfully.')).toBeVisible(); 
    await expect(page).toHaveURL('https://access-dev.swiftowl.ai/admin/clients/2079694b-623e-43e1-8201-221c2d04becb');
    await page.reload();
    await page.locator('img[src="/static/images/delete-red.png"]').nth(1).click();//for deleting the existing user
    //await page.getByRole('button' , {name:'Delete'}).click();
    await page.locator('img[src="/static/images/delete.png" ]').click();
    //await expect(page.getByText('deleted successfully.')).toContainText('companyName');

});
})
});
