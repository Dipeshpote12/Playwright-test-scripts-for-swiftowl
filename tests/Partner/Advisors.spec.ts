import{test , expect} from '@playwright/test';

test.describe('Partner Module Tests',{
    tag: '@Partner'
}, () => {

test.describe.configure({
        mode: 'serial'
    });


test.beforeEach( async({page})=>{
await page.goto('https://access-dev.swiftowl.ai/login');

await page.fill('#name','qcp1@cyberguard360.com');
await page.fill('#passwordField','Musu30@in');
await page.click('#submit');
});

test.describe('Advisor' ,{
    tag:'@Advisor'
},()=>{


test('Advisors  module' , async({page})=>{

   await test.step('click on switch to partner', async()=>{
    await page.getByText('Switch to Partner').click();
    });

   await test.step('validate url',async()=>{
    await expect(page).toHaveURL('https://access-dev.swiftowl.ai/admin/clients/2079694b-623e-43e1-8201-221c2d04becb');
    });

    await test.step('click on Advisor button',async()=>{
    await page.locator('a[href="/admin/partner/2079694b-623e-43e1-8201-221c2d04becb/advisors" ]').click();
    });

  await  test.step('validation for navigation in Advisor',async()=>{
    await expect(page).toHaveURL('https://access-dev.swiftowl.ai/admin/partner/2079694b-623e-43e1-8201-221c2d04becb/advisors');
    });

   await test.step('click on Add Advisor button',async()=>{
    await page.getByRole('button',{name:'Add Advisor'}).click();
    });

 await   test.step('click and fill name field',async()=>{
    await page.locator('#personaName').fill('mira');
    });

 await   test.step('fill the role field',async()=>{
    await page.locator('#personaDesc').fill('AI');
    });

   await test.step('fill the Categories field',async()=>{
    await page.getByPlaceholder('e.g., Strategy').fill('Finance & Invesment');
    });

    await test.step('fill the Archetypes field', async()=>{
    await page.locator('#personaArchetype').fill('Artist');
    });

   await test.step('fill the inspired by field', async()=>{
    await page.locator('#inspired_by').fill('Albert Einstein');
    });

  await  test.step('fill the Additional info field', async()=>{
    await page.locator('#additionalInfo').fill('the Additional Information');
    });
    
   await test.step('check the radio button', async()=>{
    await page.locator('#optProvideContext').check();
    });

  await  test.step('click on continue button', async()=>{
    await page.locator('#continueId').click();
    });

    await test.step('fill the provide Addtional context field', async()=>{
    await page.locator('#manualContextInput').fill('The Work Regarding the AI/ML');
    });

   await test.step('click on continue button', async()=>{
    await page.locator('#ContextContinueBtn').click();
    });

   await test.step('click on the save button', async()=>{
    await page.locator('button[onclick="submitReferences()"]').click();
    });

  await  test.step('click on the continue button' , async()=>{
    await page.locator('button[onclick="savePersona()"]').click();
    });
   // await page.getByText('Back to Clients').click(); for back to clients button
  
});
});
});