import{ test , expect} from "@playwright/test";


test.use({
    locale:'hi-IN'
})

test('google apply configuration' , async({page})=>{
await page.goto('https://www.google.com/');

});