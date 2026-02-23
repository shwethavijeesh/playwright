const {test, expect}= require('@playwright/test')
test("Popup validations", async({page})=>{

    await page.goto('https://www.saucedemo.com');
    await expect(page.locator("h3[data-test='error']")).toBeHidden();//default hidden
    await page.locator("#login-button").click();
    await expect(page.locator("h3[data-test='error']")).toBeVisible();

    await page.goto('https://selenium.qabible.in/index.php');
    await page.locator("#alert-modal").click();
    await page.locator("a[href='javascript-alert.php']").click(); 
    await page.locator(".btn.btn-warning").click();
    page.on('dialog',async dialog=>{
        //dialog event fire when browser show pop up such as alert , comfirm and prompt
        await page.waitForTimeout(3000);//3 sec delay
        await dialog.accept();//it will click on accept

    })
    await page.locator(".btn.btn-warning").click();
    page.on('dialog',async dialog=>{
        await page.waitForTimeout(3000);//3 sec delay
        await dialog.dismiss(); // user click on cancel prompt

    })
    
    await page.locator("#others").hover();//mouse hover effect it will not click
    await page.goto("https://demoqa.com");//open the web page that contain frame
    await page.locator("//h5[normalize-space()='Alerts, Frame & Windows']").click();
    await page.locator("//span[normalize-space()='Frames']").click();
    const framePage=page.frameLocator("#frame1");//will take the iframe locator by inspect
    console.log(await framePage.locator("#sampleHeading").textContent());//css  taking text of the frame
    //await page.pause();
})

   //snapshot and screenshots

   test("Screenshot",async ({page})=>{

   await page.goto('https://www.saucedemo.com');
   await expect(page.locator(".error-message-container.error")).toBeHidden();//initailly error message hidden
   await page.locator("#login-button").click();
   await page.locator("h3[data-test='error']").screenshot({path:'error.png'});//will take error message screenshot
   await expect (page.locator("h3[data-test='error']")).toBeVisible();
   await page.screenshot({path:"error1.png"});//screenshot of the entire page 
   //await page.pause();

   })

   //visual comparison

   test("Visual Comparison",async({page})=>{

   await page.goto('https://www.saucedemo.com');
   expect(await page.screenshot()).toMatchSnapshot('saucedemo.png');//first will take screenshot will fail test case
   //  and then second time run it will compare screenshot
   
   })
   
  
   
