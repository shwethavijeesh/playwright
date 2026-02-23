/*const { test, expect } = require('@playwright/test');

//new method

test.only("Browser context Playwright test",async({browser})=>{
//only for function need to write await, using context objecct we are opening
// page by providing URL
const context =await browser.newContext();//here context object created for browser
//using thsi context object page created
const page = await context.newPage();
const userName=page.locator('[formcontrolname="username"]');
const password=page.locator('input[type="password"]');
const submit=page.locator(".p-button-label")
await page.goto("https://dev-ntp-console.ntpayments.net/")
//await page.locator('p-dropdown:has-text("United Arab Emirates AED")');
await page.locator('li[role="option"]:has-text("United Arab Emirates AED")');
await userName.first().fill("admin");
await password.fill("123123");
await submit.click();

await page.waitForLoadState('networkidle');
//create stand
//await page.locator('//span[text()="Kiosk"]').click();//REVERT 
await page.getByRole("link",{name:"Kiosk"}).click();
//await page.locator("//a[.//span[normalize-space()='Kiosk']]").click();//mam suggested method
//await page.getByRole("link", { name: "Kiosk infrastructure" }).click();//NOT getting getbyrole()
//await page.locator('//span[text()="Kiosk infrastructure"]').click();//REVERT
await page.locator('li[aria-label="Kiosk infrastructure"]').click();
await page.getByRole("link",{name:"Stands"}).click();
//await page.locator('(//span[text()="Stands"])[1]').click();//REVERT
await page.getByRole("button",{name:"Create stand"}).click();
//await page.locator('//button[.//span[text()="Create stand"]]').click();//REVERT
await page.locator('input[formcontrolname="serialNumber"]').fill("SN00000690");
await page.locator('input[formcontrolname="title"]').fill("Kiosk");
await page.locator('button[label="Create"]').click();
await expect(page.getByText('Stand created')).toBeVisible();
await page.waitForTimeout(6000);

//stand details and edit disable stand 
//await page.getByRole("link",{name:"Serial number"}).click();//Special locator nt wrking
//await page.locator('(//span[text()="Serial number"])').click();//REVERT
await page.locator('th[title="Serial number"]').click();
await page.locator('input[formcontrolname="serialNumber"]').fill("SN00000690");
//await page.locator('//span[text()="Apply"]').click();//REVERT
await page.getByRole("button",{name:"Apply"}).click();
await page.locator('a[ptooltip="Open details"]').click();
//await page.locator('a[ptooltip="Open details"]').nth(4).click();
await page.locator('button[label="Edit"]').click();
await page.locator(".p-checkbox-box").nth(0).click();//checkbox
//await page.locator(".p-button-label").nth(1).click(); edit submit button
await page.locator('.p-button-label').nth(1).click();
await page.waitForLoadState('networkidle');
//await page.waitForTimeout(5000);//comment

//stand working area
//await page.locator('(//span[text()="Working area"])[1]').waitFor();//REVERT
//await page.locator('(//span[text()="Working area"])[1]').click();//REVERT
await page.locator('li[aria-label="Working area"]').waitFor();
await page.locator('li[aria-label="Working area"]').click();
await page.waitForTimeout(4000);
//await page.locator('(//span[text()="Edit"])').click(); working area edit
await page.locator('(//button[@label="Edit"])').click();
//await page.locator('(//span[text()="Select"])').click();//REVERT
//await page.locator('(//button[label="Select"])').waitFor();
//await page.locator('(//button[label="Select"])').click();
await page.getByRole('button', { name: 'Select' }).waitFor();
await page.getByRole('button', { name: 'Select' }).click();
await page.locator('button[ptooltip="Select staff"]').click();
//await page.locator('(//span[text()="Submit"])').click();//REVERT
//await page.locator('(//button[label="Submit"])').click();//REVERT
await page.getByRole('button', { name: 'Submit' }).click();
await expect(page.getByText('Manager changed')).toBeVisible();//assertion 


//collector working area 

//await page.locator('(//a[contains(text()," Collector working area ")])').waitFor();//REVERT
//await page.locator('(//a[contains(text()," Collector working area ")])').click();//REVERT
await page.getByRole('link', { name: 'Collector working area' }).waitFor();
await page.getByRole('link', { name: 'Collector working area' }).click();
//await page.waitForLoadState('networkidle');
await page.waitForTimeout(4000);
//await page.locator('(//span[text()="Edit"])').click();
await page.locator('//button[@label="Edit"]').waitFor({ state: 'visible' });
await page.locator('(//button[@label="Edit"])').click();
//await page.locator('(//span[text()="Select"])').click();//REVERT
await page.getByRole('button', { name: 'Select' }).click();
await page.locator('(//button[contains(text(),"Select")])[1]').waitFor();
await page.locator('(//button[contains(text(),"Select")])[1]').click();
//await page.locator('(//span[text()="Submit"])').click();//REVERT
await page.getByRole('button', { name: 'Submit' }).click();
await expect(page.getByText('Collector working area changed')).toBeVisible();//assertion
await page.waitForLoadState('networkidle');



//Technician working area

//await page.locator('(//a[contains(text()," Technician working area ")])').waitFor();//REVERT
//await page.locator('(//a[contains(text()," Technician working area ")])').click();//REVERT
await page.getByRole('link', { name: 'Technician working area' }).waitFor();
await page.getByRole('link', { name: 'Technician working area' }).click();
await page.waitForTimeout(4000);
//await page.locator('(//span[text()="Edit"])').click();REVERT
await page.getByRole('button', { name: 'Edit' }).click();
await page.locator('(//button[@label="Select"])').click();
await page.locator('(//button[contains(text(),"Select")])[1]').waitFor();
await page.locator('(//button[contains(text(),"Select")])[1]').click();
//await page.locator('(//span[text()="Submit"])').click();//REVERT
await page.getByRole('button', { name: 'Submit' }).click();
await expect(page.getByText('Technician working area changed')).toBeVisible();//assertion
await page.waitForLoadState('networkidle');

//Cashier working area 
//await page.locator('(//a[contains(text(),"Cashier working area")])').waitFor();//REVERT
//await page.locator('(//a[contains(text(),"Cashier working area")])').click();//REVERT
await page.getByRole('link', { name: 'Cashier working area' }).waitFor();
await page.getByRole('link', { name: 'Cashier working area' }).click();
await page.waitForTimeout(4000);
//await page.locator('(//span[text()="Edit"])').click();//REVERT
await page.getByRole('button', { name: 'Edit' }).click();
await page.locator('(//button[@label="Select"])').click();
await page.locator('(//button[contains(text(),"Select")])[1]').waitFor();
await page.locator('(//button[contains(text(),"Select")])[1]').click();
await page.locator('(//span[text()="Submit"])').click();
await expect(page.getByText('Cashier working area changed')).toBeVisible();
await page.waitForLoadState('networkidle');


//Images Add
await page.locator('(//span[text()="Images"])[1]').waitFor();
await page.locator('(//span[text()="Images"])[1]').click();
await page.locator('(//button[@label="Add"])').click();
await page.locator('input[formcontrolname="title"]').fill("SampleImage");
const fileInput = page.locator('input[type="file"]');
await fileInput.waitFor({ state: 'attached' });
// Set file directly (NO click)
await fileInput.setInputFiles(
  'C:\Users\Shwetha\Documents\work\Kiosk 3\screen recording\Bonus Details missing wifi off.png'
);

//Wave
//await page.locator('(//span[text()="Wave"])').waitFor();
//await page.locator('(//span[text()="Wave"])').click();
await page.locator('(//span[contains(text(),"Wave")])[1]').waitFor();
await page.locator('(//span[contains(text(),"Wave")])[1]').click()
await page.waitForTimeout(5000);
await page.locator('//button[@label="Edit"]').waitFor({ state: 'visible' });
await page.locator('(//button[@label="Edit"])').click();
await page.locator('(//button[@label="Choose"])').click();
//await page.locator('(//button[contains(text(),"Select")])[1]').waitFor();
//await page.locator('(//button[contains(text(),"Select")])[1]').click();
await page.locator('xpath=(//button[contains(text(),"Select")])[1]').waitFor();
await page.locator('xpath=(//button[contains(text(),"Select")])[1]').click();
await page.locator('(//span[text()="Submit"])').click();
await expect(page.getByText('Updated')).toBeVisible();//assertion
await page.waitForLoadState('networkidle');

//Variant 
//await page.locator('(//span[text()="Variant"])[1]').waitFor();
//await page.locator('(//span[text()="Variant"])[1]').click();
//await page.locator('(//span[contains(text(),"Variant")])[1]').waitFor();
//await page.locator('(//span[contains(text(),"Variant")])[1]').click();
await page.locator('xpath=(//span[contains(text(),"Variant")])[1]').waitFor();
await page.locator('(//span[contains(text(),"Variant")])[1]').click();
await page.waitForTimeout(6000);
await page.locator('//button[@label="Edit"]').waitFor({ state: 'visible' });//comment if fail
await page.locator('(//button[@label="Edit"])').click();
await page.locator('(//button[@label="Choose"])').click();
await page.locator('xpath=(//button[contains(text(),"Select")])[1]').waitFor();
await page.locator('xpath=(//button[contains(text(),"Select")])[1]').click();
await page.locator('(//span[text()="Submit"])').click();
await expect(page.getByText('Updated')).toBeVisible();//assertion
await page.waitForLoadState('networkidle');

//Bus stop 
//await page.locator('(//span[text()="Bus stop"])').waitFor();
//await page.locator('(//span[text()="Bus stop"])').click();
await page.locator('(//span[contains(text(),"Bus stop")])[1]').waitFor();
await page.locator('(//span[contains(text(),"Bus stop")])[1]').click();
await page.waitForTimeout(5000);
await page.locator('(//button[@label="Edit"])').click();
await page.locator('(//button[@label="Choose"])').click();
await page.locator('(//button[contains(text(),"Select")])[1]').waitFor();
await page.locator('(//button[contains(text(),"Select")])[1]').click();
await page.locator('(//span[text()="Submit"])').click();
await expect(page.getByText('Updated')).toBeVisible();//assertion
await page.waitForLoadState('networkidle');
await page.pause();

});
*/