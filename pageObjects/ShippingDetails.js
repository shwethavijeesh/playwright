class ShippingDetails{

    constructor(page){

        this.page=page;
        this.firstName=page.locator("#first-name");
        this.lastName=page.locator("#last-name");
        this.postalCode=page.locator("#postal-code");
        this.continue=page.locator("#continue");

    }

    async fillData(firstName,lastName,postalCode){
      
      await this.firstName.fill(firstName);//shipping
      await this.lastName.fill(lastName);
      await this.postalCode.fill(postalCode);

    }

    async conTinue(){

        await this.continue.click();
    }

}

module.exports=ShippingDetails;