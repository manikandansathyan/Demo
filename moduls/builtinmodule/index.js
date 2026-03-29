const { error } = require('console')
const fs= require('fs')

// Synchronous method
// fs.writeFileSync("dem.txt",'Ivde vannalloo')


// async method

fs.writeFile('dem.txt','Async vannalloo',(err)=>
    {
    if (err) {
        console.log(err,' File error');
        
    } else {
        console.log('File created successfully');
        
    }
})