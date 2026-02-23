const { devices } = require("@playwright/test");

//playwright configuration using oject 
const config=({
  testDir : './tests', //this is the test directory 
  retries: 1,//how many time retry
  workers: 2, //how many browsers run at a time
  timeout : 40*1000,// 40 milliseconds for waiting period only in the case of any error occur
  expect : {
    timeout : 40*1000// assertion timeout waiting period
  },
  reporter : 'html',
  projects:[
    {
    name:'safari',
  use :{
    browserName : 'webkit', //which browser use this for safari
    headless : true,// it will open the browser on excecution
    screenshot :'on',//on, off, only on failiure
    trace : 'on'

    },
  },
  {
  name:'chrome',
  use :{
    browserName : 'chromium', //which browser use this for safari
    headless : false,// it will open the browser on excecution
    screenshot :'off',//on, off, only on failiure
    trace : 'on',
    //viewport:{width:720,height:720}
    // ...devices['iPhone 11'],
    ignoreHttpsErrors:true,//will not show https error it will ignore
    Permissions:['geolocation'],
    vedio:'retain-on-failiure'//only when failure

    },
  }//if giving one set give ,
]
})
module.exports=config;//to export the configuration file 