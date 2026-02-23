const { test, expect } = require("@playwright/test");
/*const Login = require("../pageObjects/Login");
const Dashboard = require("../pageObjects/Dashboard");
const Cart = require("../pageObjects/Cart");
const ShippingDetails = require("../pageObjects/ShippingDetails");
const Summary = require("../pageObjects/Summary");*/
const POManager = require("../pageObjects/poManager");
const { customtest } = require("../Utils/test-base");
const testData=JSON.parse(JSON.stringify(require('../Utils/placeholderTestData.json')))//calling
//  any json fle stringify used to convert into string
for(const data of testData){
test(`@web Shopping Cart Application Automation- Page Object Model for ${data.productName}`,async ({page})=>{
    //each time title need to chnage
    //const username="standard_user";
    //const pass="secret_sauce";
    //const productName="Sauce Labs Backpack";
    const poManager=new POManager(page);//this is calling PO manager class object

    //const login=new Login(page);
    const login=poManager.getLogin();
    await login.goto();//using object calling function inside loginclass
    await login.validLogin(data.username,data.pass);//to take data from json

    //const dashboard=new Dashboard(page);
    const dashboard=poManager.getDashboard();
    await dashboard.selectProduct(data.productName);
    await dashboard.moveToCart();

    
    //const cart=new Cart(page);
    const cart=poManager.getCart();
    await cart.getChecked();
    await cart.onCheckout();

    //const shipping=new ShippingDetails(page);
    const shipping=poManager.getShippingdetails();
    await shipping.fillData("shwetha","Vijeesh","670102");//no need of declaration only if parameterization needed declare variable
    await shipping.conTinue();
    
    //const summary=new Summary(page);
    const summary=poManager.getSummary();
    await summary.Summary();
    console.log(await summary.itemTotal.textContent());
    //expect(await summary.itemTotal.textContent()).toContain("Item total: $29.99");//no need of test. in thi
    // s assertion , tocontain assertion need to put await and textContent()
    await summary.Finish();
    expect(summary.summaryHead).toHaveText("Thank you for your order!");//only locator needed
    //as assertion type is tohavetext
   

})
}
customtest("Client App Login",async({page,testDataForOrder})=>{

     const poManager=new POManager(page);//this is calling PO manager class object

    //const login=new Login(page);
    const login=poManager.getLogin();
    await login.goto();//using object calling function inside loginclass
    await login.validLogin(testDataForOrder.username,testDataForOrder.pass);//to take data from json

    //const dashboard=new Dashboard(page);
    const dashboard=poManager.getDashboard();
    await dashboard.selectProduct(testDataForOrder.productName);
    await dashboard.moveToCart();

    
    //const cart=new Cart(page);
    const cart=poManager.getCart();
    await cart.getChecked();
    await cart.onCheckout();


})