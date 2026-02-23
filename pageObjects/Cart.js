class Cart{

    constructor(page){

        this.page=page;
        this.cartItems=page.locator(".inventory_item_name");
        this.checkOut=page.locator("#checkout")
    }


    async getChecked(){

        this.cartItems.waitFor();
        const bool=await this.cartItems.isVisible();
        console.log(bool);
    }

    async onCheckout(){

        await this.checkOut.click();
    }
}

module.exports=Cart;