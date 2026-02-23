const {test, expect}= require('@playwright/test')
test("@special Client App Login using Special Locator" , async({page})=>{
const userName=page.getByPlaceholder("Username");
const password=page.getByPlaceholder("Password");
const login=page.getByRole("button",{name:"Login"});
const cardTitle=page.locator(".inventory_item_name");
await page.goto('https://www.saucedemo.com');
await userName.fill("standard_user");
await password.fill("secret_sauce");
await login.click();
await page.waitForLoadState('networkidle');
await cardTitle.first().waitFor();

const titles = await cardTitle.allTextContents();
console.log(titles);
const ProductNames = "Sauce Labs Backpack";
const count = await cardTitle.count();
console.log(count);

//item adding to cart//

const product = page.locator('.inventory_item');
for (let i = 0; i < count; i++) {

if (await cardTitle.nth(i).textContent() === ProductNames) {

await product.nth(i).locator("text=Add to Cart").click();
break;
}
}
   
await page.locator(".shopping_cart_badge").click();
await page.getByRole("link",{name:"Sauce Labs Backpack"}).waitFor();//to keep newtwork slow , default time will take

await page.getByRole("button",{name:"Checkout"}).click();
await page.getByPlaceholder("First Name").fill("shwetha");
await page.getByPlaceholder("Last Name").fill("vijeesh");
await page.getByPlaceholder("Zip/Postal Code").fill("670102");
await page.getByRole("button",{name:"Continue"}).click();
await page.getByRole('button', { name: 'Finish' }).waitFor();
//await page.locator(".summary_info").waitFor();// to wait the pa
const itemTotal=await page.getByText("Item total: $29.99").textContent();//for assetion storin
console.log(itemTotal);
test.expect(itemTotal).toContain("Item total: $29.99");
await page.getByRole("button",{name:"Finish"}).click();
await expect (page.getByText("Thank you for your order!")).toHaveText("Thank you for your order!");
//await expect(page.getByRole('heading',{name:'Thank you for your order!'})).tobev
//await page.pause();

});



