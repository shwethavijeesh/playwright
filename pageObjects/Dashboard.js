class Dashboard{

    constructor(page){

        this.page=page;
        this.cardTitle=page.locator(".inventory_item_name");
        this.product= page.locator(".inventory_item");
        this.cart=page.locator(".shopping_cart_badge");
    }

    async selectProduct(productName){

    await this.page.waitForLoadState('networkidle');//keeping system network idle to make slowness
    await this.cardTitle.first().waitFor();//timeout seonds can define here 
    const titles=await this.cardTitle.allTextContents();
    console.log(titles);
    //const productName ="Sauce Labs Backpack"
    const count=await this.cardTitle.count();
    console.log(count);
    //const product= page.locator(".inventory_item")// to add cart of first product
    for(let i=0;i<count;i++)
    {
    if(await this.cardTitle.nth(i).textContent()===productName)
    {
        await this.product.nth(i).locator("text=Add to cart").click();
        break;//to exit after condition met to come out of for loop
    }
    }
    }

    async moveToCart(){

        await this.cart.click();
    }
}

module.exports=Dashboard;