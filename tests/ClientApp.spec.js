const {test, expect} = require('@playwright/test');


test('Browser Context-Validating Error login', async ({page})=> 
{
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("#userEmail").fill("kenadams@gmail.com");
    await page.locator("#userPassword").type("Aa!123456");
    await page.locator("[value='Login']").click();
    //await page.waitForLoadState('networkidle'); Espera a que cargue toda la pagina- anda raro. Necesario esperar para que funcione allTextContents
    await page.locator(".card-body b").first().waitFor();
    const titles = await page.locator(".card-body b").allTextContents();
    console.log(titles)




});