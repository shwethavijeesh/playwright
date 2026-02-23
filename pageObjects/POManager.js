const Cart = require("./Cart");
const Dashboard = require("./Dashboard");
const Login = require("./Login");
const ShippingDetails = require("./ShippingDetails");
const Summary = require("./Summary");

class POManager{

    constructor(page){

        this.page=page;//save the page object inside class
        //creating object of the each classes
        this.login = new Login(this.page);//it will import login class
        this.dashboard=new Dashboard(this.page);
        this.cart=new Cart(this.page);
        this.shipping=new ShippingDetails(this.page);
        this.summary=new Summary(this.page);

    }

    getLogin(){

        return this.login;//return login page object

    }

    getDashboard(){

        return this.dashboard;
    }

    getCart(){

        return this.cart;
    }

    getShippingdetails()
    {
        return this.shipping;
    }

    getSummary(){

        return this.summary;
    }


}
module.exports=POManager;
