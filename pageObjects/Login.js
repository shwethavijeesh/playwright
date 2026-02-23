class Login{

    constructor(page){
        
    this.page=page;//perticular login class 
    this.userName=page.locator("#user-name");//global variable declaration 
    this.password=page.locator("#password");
    this.login=page.locator("#login-button");

    }

    async goto(){

        await this.page.goto('https://www.saucedemo.com'); 
    }

    async validLogin(username,pass){
     await this.userName.fill(username);//use variable 
     await this.password.fill(pass);
     await this.login.click();

    }
}
module.exports=Login;//for exporting support dashbiard need this data