const base=require('@playwright/test')
//base class is the parent class to test class and it is been extended
//to create custom test which is the customized form of the test class
exports.customtest=base.test.extend(
    //here inherit test class , here base is the parent class
    {
        testDataForOrder :{
        //this is object and it will be used as fixture in clientAppObject
            username:"standard_user",
            pass:"secret_sauce",
            productName:"Sauce Labs Backpack"
        }
    }
)
