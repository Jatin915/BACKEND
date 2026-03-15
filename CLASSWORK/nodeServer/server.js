const user = {
    name: "John Doe",
    age: 30,
    email: "john.doe@example.com"
}

const http = require('http');
const fs = require('fs');
const server = http.createServer((req, res) => {

    const url = req.url;
    const method = req.method;

    if(url === "/user" && method === "GET") {
        res.writeHead(200, {"content-type" : "application/json"})
        res.end(JSON.stringify(user));
    }

    else if(url === "/user/data" && method === "POST") {

        let body = "";
        req.on("data", chunk => {
            body = chunk;
        });

        req.on("end", ()=>{
            fs.appendFile("./file.txt", body, () => {
                res.writeHead(201, "data saved", {"content-type" : "text/plain"})
                res.end("data saved sucessfully");
            })
        })
    }
});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});