const {test, expect}= require('@playwright/test')
const ExcelJS=require("exceljs")
const path = require('path');
test("Excel Demo download",async ({page})=>{

    await page.goto("https://selenium.qabible.in/index.php");
    await page.getByRole("link",{name:"TABLE"}).click();
    await page.getByRole("link",{name:"Table Data Download"}).click();
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole("button", { name: "Excel" }).click();
    const download = await downloadPromise;

    // Get downloaded file path
    const filePath = await download.path();
    console.log("Downloaded file path:", filePath);

    // Save file to custom location (optional)
    const savePath = path.join(__dirname, 'downloads', await download.suggestedFilename());
    await download.saveAs(savePath);

    console.log("File saved to:", savePath);
      
    
    async function writeExcelFile(searchValue,filePath,changeValue,change)
    {
        const workBook=new ExcelJS.Workbook();//created  an object workBook
        await workBook.xlsx.readFile(filePath);
        const workSheet=workBook.getWorksheet("Sheet1");//
        //for loop use for taking usnm n pass
        const outputData=await readExcelFile(workSheet,searchValue);
        const cell=workSheet.getCell(outputData.row,outputData.col+change);//chnage column value
        //const username=cell.value;
        //const cell2=workSheet.getCell(outputData.row,outputData.col+1);
        //const pass=cell2.value;
        //then inside for loog use const , const2 values
        cell.value=changeValue;//replace data
        await workBook.xlsx.writeFile(filePath);//write /update new data in excel
    
    
    }
    async function readExcelFile(workSheet,searchValue)
    {
        //read from excel file
        let outPut={row:-1,col:-1}//the cell doesnt have value in this case
        workSheet.eachRow((row,rownumber)=>{
            //each row same like for loop method
               row.eachCell((cell,colNumber)=>{
                    
                    //reaching each cell and checking 
                    //console.log(cell.value)
                    //console.log(`row ${rownumber} column ${colNumber}`)
                if(cell.value===searchValue)
                {
                
                    outPut.row=rownumber;//the rown number is being assigned to the row in output
                    outPut.col=colNumber;//the column number is being assigned to the col in output
    
                }
    
               
    
               })
            
        })
    
        return outPut;
    }
     await writeExcelFile("Ashton Cox",savePath,"35",3);//calling function to exceute 
 
     await page.goto("https://tiiny.host");


// Wait for file chooser and click upload button
    const [fileChooser] = await Promise.all([
    page.waitForEvent('filechooser'),
    page.click('text=Upload file') // matches your button
    ]);


// Set Excel file
    await fileChooser.setFiles(filePath);

     //await page.pause();

});