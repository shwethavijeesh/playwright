const {test, expect}= require('@playwright/test');

test("@web Client App login", async({page})=>{
const userName=page.locator("#user-name");//store in variable
const password=page.locator("#password");
const login=page.locator("#login-button");
const cardTitle=page.locator(".inventory_item_name");//css path using class name start with .
await page.goto('https://www.saucedemo.com');
await userName.fill("standard_user");//use variable 
await password.fill("secret_sauce");
await login.click();
await page.waitForLoadState('networkidle');//keeping system network idle to make slowness
await cardTitle.first().waitFor();//timeout seonds can define here 
const titles=await cardTitle.allTextContents();
console.log(titles);
const productName="Sauce Labs Backpack"
const count=await cardTitle.count();
console.log(count);
const product= page.locator(".inventory_item")// to add cart of first product
for(let i=0;i<count;i++)
{
    if(await cardTitle.nth(i).textContent()===productName)
    {
        await product.nth(i).locator("text=Add to cart").click();
        break;//to exit after condition met to come out of for loop
    }
}
//add product and checkout
await page.locator(".shopping_cart_badge").click();
await page.locator(".inventory_item_name").waitFor();//to keep newtwork slow , default time will take
const bool=await page.locator(".inventory_item_name").isVisible();
console.log(bool);

await page.locator("#checkout").click();
await page.locator("#first-name").fill("shwetha");//shipping
await page.locator("#last-name").fill("vijeesh");
await page.locator("#postal-code").fill("670102");
await page.locator("#continue").click();//shipping
await page.locator(".summary_info").waitFor();// summary
const itemTotal=await page.locator(".summary_subtotal_label").textContent();//for assetion storin
console.log(itemTotal);
expect(itemTotal).toContain("Item total: $29.99");
await page.locator("#finish").click();//summary
expect(page.locator(".complete-header")).toHaveText("Thank you for your order!");
//await page.pause();

});