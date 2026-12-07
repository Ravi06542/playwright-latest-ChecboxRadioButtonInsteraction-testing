const {test, expect} = require ('@playwright/test');

test ('Checbox and Radio Button insteraction', async({page})=>{

    await page.goto('http://127.0.0.1:5500/checkbox-radio.html');
    await page.check('#subscribe');
    await expect (page.locator('#subscribe')).toBeChecked();

    await page.uncheck('#subscribe');

    await expect(page.locator('#subscribe')).not.toBeChecked();

    await page.check('input[value="female"]');
    await expect (page.locator('input[value="female"]')).toBeChecked();

    await expect(page.locator('input[value="male"]')).not.toBeChecked();
})