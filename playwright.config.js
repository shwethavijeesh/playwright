
//playwright configuration using oject 
const config=({
  testDir : './tests', //this is the test directory 
  timeout : 40*1000,// 40 milliseconds for waiting period only in the case of any error occur
  expect : {
    timeout : 40*1000// assertion timeout waiting period
  },
  reporter : 'html',
  use :{
    browserName : 'chromium', //which browser use
    headless : false,// it will open the browser on excecution
    screenshot :'on'//on, off, only on failiure
  }
})
module.exports=config;//to export the configuration file 