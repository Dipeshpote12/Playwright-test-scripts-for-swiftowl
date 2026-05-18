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

test.describe('update exiting user',{
    tag:'@CheckupdatetheAdvisor'
},()=>{
    

test('checking and updating existing Advisor' ,async ({page})=>{
await page.getByText('Switch to Partner').click();
    await expect(page).toHaveURL('https://access-dev.swiftowl.ai/admin/clients/2079694b-623e-43e1-8201-221c2d04becb');
    await page.locator('a[href="/admin/partner/2079694b-623e-43e1-8201-221c2d04becb/advisors" ]').click();
    await expect(page).toHaveURL('https://access-dev.swiftowl.ai/admin/partner/2079694b-623e-43e1-8201-221c2d04becb/advisors');
    await page.getByRole('button',{name: 'Edit'}).first().click();
    //name
    await page.locator('#code_name_edt').fill('sham');
    await page.locator('#category_edt').fill('Finance & Investment');
    await page.locator('#subtitle_edt').fill('Al');
    await page.locator('#archetype_edt').fill('Artist');
    await page.locator('#style_tone_edt').fill('Speaks and reasons like ram. Uses language, tone, and framing consistent with their public speeches, writings, and decisions.');
    await page.locator('#inspired_by_edt').fill('Albert Einstein');
    await page.locator('#crossover_edt').fill('crossover');
    await page.getByRole('button',{name:'Save'}).click();

    await expect(page.getByText('Advisor saved successfully.').first()).toBeVisible();

    await page.getByText('Back to Clients').click();
    await expect(page).toHaveURL('https://access-dev.swiftowl.ai/admin/clients/2079694b-623e-43e1-8201-221c2d04becb');
    });
});
});