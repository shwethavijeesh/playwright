//download excel file , read from that excel file , make changes in excel file 
// , update the chnages in the file and upload the file
const ExcelJS=require("exceljs")//installed exceljs is importing here
async function writeExcelFile(searchValue,filePath,changeValue,change)
{
    const workBook=new ExcelJS.Workbook();//created  an object workBook
    await workBook.xlsx.readFile(filePath);
    const workSheet=workBook.getWorksheet("Sheet1");//
    const outputData=await readExcelFile(workSheet,searchValue);
    const cell=workSheet.getCell(outputData.row,outputData.col+change);//chnage column value
    //const value=cell.value;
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
                //manually assign one cell value code
                outPut.row=rownumber;//the rown number is being assigned to the row in output
                outPut.col=colNumber;//the column number is being assigned to the col in output

            }

           

           })
        
    })

    return outPut;
}
writeExcelFile("Ashton Cox","C:/Users/shwetha.vellandy/Downloads/Obsqura Testing.xlsx","New York",2);//calling function to exceute 
//here change colm 2