const {test, expect}= require('@playwright/test')

//test.describe.configure({mode:'parallel'})//syntax for parrelle testcase run inside a file
//test.describe.configure({mode:'serial'})//to run test one after the other serial mode
//older method of writting function
test("first Playwright test",async function(){
});

//new method

test("Browser context Playwright test",async({browser})=>{
//only for function need to write await, using context objecct we are opening
// page by providing URL
const context =await browser.newContext();//here context object created for browser
//using thsi context object page created
const page = await context.newPage();
await page.goto("https://google.com");//to launch url
console.log(await page.title());//for taking google page title
const userName=page.locator("#user-name");//store in variable REVERT back
//const userName=page.locator("//input[@id='user-name']");
//const password=page.locator("//input[@id='password']");
const password=page.locator("#password");
const login=page.locator("#login-button");
//const login=page.locator("//input[@id='login-button]");
const cardTitle=page.locator(".inventory_item_name");//css path using class name start with .
await page.goto('https://www.saucedemo.com');
await userName.fill("standarduser");//use variable 
await password.fill("secret_sauce");
await login.click();
console.log(await page.locator("h3[data-test='error']").textContent());//to print the error 
// message in console
await expect(page.locator("h3[data-test='error']")).toContainText("Epic sadface");//assertion with text check
await userName.fill("");//to clear username field
await userName.fill("standard_user");//valid username
await login.click();
console.log(await cardTitle.first().textContent());//first product text
console.log(await cardTitle.nth(1).textContent());
const allTitles=await cardTitle.allTextContents();
console.log(allTitles);//print 6 item titke
await expect(cardTitle).toHaveCount(6); //check if 6 products available
//await page.pause();//to pause the page

});
//no need to mention function , fixture inside async {} called ficture

//page context
//test only will take this code only
test("page context playwright test",async({page})=>{
await page.goto("https://google.com");
console.log(await page.title());//to print google page title
await expect(page).toHaveTitle("Google");//assertions to validate the page loaded correctly
})
//user interface control

test("UI Controls", async({page})=>{

    await page.goto('https://selenium.qabible.in/index.php');
    await page.locator("//a[normalize-space()='Input Form']").click();//UI input form clicked
    await page.locator("a[href='check-box-demo.php']").click();//click checkbox demo
    await page.locator("#gridCheck").check();//checkbox checked css
    await expect(page.locator("#gridCheck")).toBeChecked();//assertion for checkbox is checked


    await page.locator("a[href='radio-button-demo.php']").click();//css
    await page.locator("#inlineRadio1").check();//radio css path
    await expect(page.locator("#inlineRadio1")).toBeChecked();//assertion to check radiobuttn clicked
    await page.locator("label[for='inlineRadio24']").check();//css 
    expect(await page.locator("label[for='inlineRadio24']").isChecked()).toBeTruthy;//assertion
    //raido button is checked true 


    await page.locator("a[href='select-input.php']").click(); //css
    await page.locator("#single-input-field").selectOption("Red");//dropdown css
    await expect(page.locator("#single-input-field")).toHaveValue("Red");//assertion
    await page.locator("a[href='form-submit.php']").click();//css
    await page.locator("#validationCustom01").fill("shwetha");
    await page.locator("#validationCustom02").fill("vijeesh");
    await page.locator("#validationCustomUsername").fill("shwethav");
    await page.locator("#validationCustom03").fill("shabiya");
    await page.locator("#validationCustom04").fill("AUH");
    await page.locator("#validationCustom05").fill("670102");
    await page.locator("#invalidCheck").check();
    await page.locator("button[type='submit']").click();
    await expect(page.locator("#message-one")).toHaveText("Form has been submitted successfully!");
    await page.locator("//a[normalize-space()='Simple Form Demo']").click();
    await page.locator("#single-input-field").fill("Hello");
    await page.locator("#button-one").click();
    await expect(page.locator("#message-one")).toHaveText("Your Message : Hello");//assertion
    expect(await page.locator("#message-one").isVisible()).toBeTruthy();//check true or false assertion
//child window and new tab TC
});

test("Child window and new tab handling", async ({browser})=>{
    const context = await browser.newContext();//new browser cookie to open
    const page = await context.newPage();//page represent perticular tab or window
    await page.goto("https://google.com");//first tab
    const [childPage]=await Promise.all([
    
//Promise key used whenmore than one line of code , to execute each line of code excecute
      context.waitForEvent("page"),//parameter of promise
      page.evaluate(()=>window.open("https://www.saucedemo.com"))//new window open

    ])
    //second way of opening
      const newTab= await context.newPage();
      await newTab.goto("https://github.com")//3rd tab , like this we can open n number of window
      //await page.pause();

       
});
//special locators
test("special locators", async({page})=>{
    await page.goto('https://selenium.qabible.in/index.php');
    //await page.locator("//a[normalize-space()='Input Form']").click();//xpath
    await page.getByRole("link",{name:"INPUT FORM"}).click();
    //await page.locator("a[href='check-box-demo.php']").click();
    await page.getByRole("link",{name:"Checkbox Demo"}).click();
    await page.getByLabel("Click on this check box").check();//get by label
    //await page.locator("a[href='radio-button-demo.php']").click();
    await page.getByRole("link",{name:"Radio Buttons Demo"}).click();
    await page.getByLabel("45 to 60").check();//get by label
    //await page.locator("a[href='select-input.php']").click();
    await page.getByRole("link",{name:"Select Input"}).click();
    await page.getByLabel("Select Color").selectOption("Red") ;//drop down
    //await page.locator("a[href='form-submit.php']").click();
    await page.getByRole("link",{name: 'Form Submit', exact: true}).click();//will pick exact Form Submit keyword
    await page.getByPlaceholder("First name").fill("shwetha");
    await page.getByPlaceholder("Last name").fill("vijeesh");
    await page.getByPlaceholder("Username").fill("shwethav");
    await page.getByPlaceholder("City").fill("shabiya9");
    await page.getByPlaceholder("State").fill("AUH");
    await page.getByPlaceholder("Zip").fill("670101");
    await page.getByLabel("Agree to terms and conditions").check();
    await page.getByRole("button",{name:"Submit form"}).click();//get by role for button or hyperlink
    await page.getByRole("link",{name:"Simple Form Demo"}).click();//hyperlink click
    await page.getByPlaceholder("Message").fill("Hello");
    await page.getByRole("button",{name:"Show Message"}).click();

    await expect (page.getByText("Your Message : hello")).toHaveText("Your Message : Hello");//assertion to check the text message
    //await page.pause();
   



})
    


