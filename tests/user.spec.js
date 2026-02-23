const {test, expect}= require('@playwright/test')
test("@api Get Request-fetch users" , async({request})=>{

const response=await request.get('https://jsonplaceholder.typicode.com/users');//api response store in variable
expect(response.ok()).toBeTruthy();//assertion to check respomse code 200 or 201 
const body=await response.json();
expect(body.length).toBeGreaterThan(0);//checking API response array  , test pass if api response return atleast one result
console.log(body);//to print the response of get()
console.log(body[0].name);//first element will  print from response of get()
})
test("@api Post Request- Create User", async({request})=>{
//thois code send a post request to an api to create new user 
const response=await request.post('https://jsonplaceholder.typicode.com/users',
{
    data: {
        name:'John Do',
        Username:'John123',
        email:'John@gmail.com'

    }
});
expect (response.status()).toBe(201);// checking post request was success
const responseBody=await response.json();//will print the response body
expect (responseBody.name).toBe("John Do");//it will print the name John Do
})