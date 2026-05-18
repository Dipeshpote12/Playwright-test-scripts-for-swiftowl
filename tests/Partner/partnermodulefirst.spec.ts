import{test , expect} from '@playwright/test';

test.describe('Partner' ,{
    tag:'@partner'
},()=>{


test.beforeEach( async({page})=>{
await page.goto('https://access-dev.swiftowl.ai/login');

await page.fill('#name','qcp1@cyberguard360.com');
await page.fill('#passwordField','Musu30@in');
await page.click('#submit');
});

//test for edit client logo and manage client button
test.describe('partner front page' ,{
    tag:'@frontpage'

},()=>{
test('Partner mode front page', async({page})=>{

 await test.step('click on switch to manager' ,async()=>{
  await page.getByText('Switch to Partner').click();
 });
 await test.step('click on Export Excel button and reload',async()=>{
  await page.getByRole('button',{name :'Export Excel'}).click();
  await page.reload();
 });

 await test.step('click on edit client and fill the details and click on next button',async()=>{
  await page.locator('[data-id="384"]').click();
  await page.locator('#company_name').fill('CPR');
  await page.locator('#company_credits').fill('900');
  await page.locator('#company_active').check();
  await page.locator('#use_root_llms').check();
  await page.locator('#company_can_select_models').check();
  //await page.locator('#nextStepBtn').click({force:true}); //it is use for bottom button next
  await page.locator('#nextStepBtnTop').click();
  }); //it is use for top button next

  await test.step('select the advisor and click on save button' , async()=>{
  await page.locator('#companyAdvisorSearch').fill('Alpha');
  await page.locator('#company_advisor_3').check();
  await page.locator('#saveCompanyBtnTop').click();// save button for top 
  });

  await test.step('validate the url and click on manage client image' , async()=>{
  await expect.soft(page).toHaveURL('https://access-dev.swiftowl.ai/admin/clients/2079694b-623e-43e1-8201-221c2d04becb');
  //await page.locator('#saveCompanyBtn').click(); //save button for bottom
 // await expect(page.getByText('Client updated successfully.')).toBeVisible();

  // validate manage client button
 await page.locator('img[src="/static/images/view.png"]').nth(1).click();
 //await expect.soft(page).toHaveURL('https://access-dev.swiftowl.ai/admin/credits/659e79f1-7b20-4eb5-b09d-57340edaa6cf');
});
});
});
});