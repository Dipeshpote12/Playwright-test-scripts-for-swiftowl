import{test , expect} from "@playwright/test";

test.describe('swiftowlapi',{
     tag:'@SwiftowlApi'
},async()=>{

test.beforeEach(async({page})=>{
 await page.goto('https://access-dev.swiftowl.ai/login');

  await page.fill('#name','qcp1@cyberguard360.com');
  await page.fill('#passwordField','Musu30@in');
  await page.click('#submit');
});

//swiftowl Api updation and save
test('LLM provider', async({page})=>{

     await test.step('click on the manager mode', async()=>{
    await page.getByRole('link' , {name :'Switch to Manager'}).click();
     });

     await test.step('click o the LLM provider button' ,async()=>{
     await page.getByText('LLM Providers').click();
     //for chat model
     });

     await test.step('select the chat mode',async()=>{
     await page.locator('.model-select').nth(0).selectOption('openai/gpt-5.4');
     await page.locator('.model-select').nth(1).selectOption('Google: Gemini 3.1 Pro Preview');
     await page.locator('.model-select').nth(2).selectOption('Anthropic: Claude Sonnet 4.6');
     });
     //for role
     await test.step('select a role',async()=>{
     await page.locator('select[data-slot="1"]').selectOption({label:'2. Chat Validator'});
     await page.locator('select[data-slot="2"]').selectOption({label:'2. Chat Validator'});
     await page.locator('select[data-slot="3"]').selectOption({label:'2. Chat Validator'});
     });
     //i use force true because the element is hidden
     await test.step('click on the save button' , async()=>{
     await page.locator('#chatWidgetBtn').click({force :true});
     await page.locator('#saveOrderBtn').click({force: true });
     });
});
});