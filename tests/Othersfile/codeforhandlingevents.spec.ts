import{test , expect} from '@playwright/test';

test('check console and network errors', async ({ page }) => {

    // Console Errors
    page.on('console', msg => {

        console.log(`Console Type: ${msg.type()}`);
        console.log(`Console Message: ${msg.text()}`);

        expect.soft(
            msg.type(),
            `Error found in console: ${msg.text()}`
        ).not.toBe('error');

    });

    // Network Errors
    page.on('response', response => {

        if (response.status() >= 400) {

            console.log(
                `Failed Request: ${response.url()} - ${response.status()}`
            );

        }

    });

   

    await page.getByRole('button', { name: 'Start Chatting' }).click();

    await page.waitForTimeout(3000);

});