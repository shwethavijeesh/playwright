/*const {test}= require('@playwright/test')

//new method

test.only("Browser context Playwright test",async({browser})=>{
//only for function need to write await, using context objecct we are opening
// page by providing URL
const context =await browser.newContext();//here context object created for browser
//using thsi context object page created
const page = await context.newPage();
await page.goto("https://google.com");//to launch url
console.log(await page.title());//for taking google page title
await page.goto("https://www.dunesinternationalschool.com/");
await page.locator("ul[id='et-secondary-nav'] li[class='lgn menu-item menu-item-type-custom menu-item-object-custom menu-item-482']").click();  
await page.locator("input[name='loginid']").fill("P15693");
await page.locator("input[name='password']").fill("123456");
await page.locator("input[value='Sign In']").click();
//console.log(await page.locator("small[class='ng-star-inserted']").textContent());//to print the error 
// message in console
});
*/