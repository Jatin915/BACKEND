const { log } = require('console');
const fs = require('fs');

// SYNCHRONOUSLY READ THE FILE
// const data = fs.readFileSync('file.txt', "utf-8");
// log(data);

// ASYNCHRONOUSLY READ THE FILE
// fs.readFile("file.txt", "utf-8", (err, data) => {
//         if(err) throw err;
//         else log(data);
// });

// ASYNCHRONOUSLY WRITE IN THE FILE
// fs.writeFile("file.txt", "I love you", "utf-8", (err) => {
//     if(err) throw err;
//     log("file written");
// });

// ASYNCHRONOUSLY APPEND CONTENT IN THE FILE
// fs.appendFile("file.txt", " Shikhar", "utf-8", (err) => {
//     if(err) throw err;
//     log('successfully append content in the file');
// })

// SYNCHRONOUSLY APPEND CONTENT IN THE FILE
// fs.appendFileSync('file.txt', ' and his wife.');
// log('content appended successfully');