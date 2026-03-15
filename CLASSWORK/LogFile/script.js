const fs = require('fs');
const http = require('http');

const server = http.createServer((req, res) => {
    const url = req.url;
    const method = req.method;

    const date = new Date().toISOString;
    let body = ""
    req.on("data" , (chunk) => {
        body = chunk;
    });

    req.on("end", () => {
       const log = `new log - ${date} | Method - ${method} | URL - ${url} | Body - ${body}\n`;

       fs.appendFile('log.txt', log, (err) => {
         if(err) {
            res.end("error exist!");
            throw err;
        }
        else {
            res.writeHead(200, "OK");
            res.end("logged successfull");
        }
    });

    })

    

}).listen(3000, () => {
    console.log("server started!");
})