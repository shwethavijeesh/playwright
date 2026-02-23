class Summary{

    constructor(page){
     this.page=page;
     this.summaryInfo=page.locator(".summary_info");
     this.finish=page.locator("#finish");
     this.itemTotal=page.locator(".summary_subtotal_label");
     this.summaryHead=page.locator(".complete-header");

    }

    async Summary(){

        await this.summaryInfo.waitFor();// summary
       
        console.log(await this.itemTotal.textContent());
        
        
    }

    async Finish(){
  
        await this.finish.click();//summary
         console.log(await this.summaryHead.textContent());
    }
}

module.exports=Summary;