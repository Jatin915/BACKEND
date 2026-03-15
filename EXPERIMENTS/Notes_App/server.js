const http = require('http');
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'notes.json');

const server = http.createServer((req,res) => {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const pathname = url.pathname;
    
    if(req.method === "GET" && pathname === "/") {
        res.writeHead(200, {"Content-Type" : "text/plain"});
        res.end("Welcome to Notes App");
    }

    // DISPLAY NOTE OR NOTES
    else if(req.method === "GET" && pathname === "/notes") {
        const id = url.searchParams.get("id");
        
        fs.readFile(filePath, 'utf-8', (err, data) => {
            if(err) {
                res.writeHead(500, {"Content-Type" : "text/plain"});
                res.end("Error reading file");
                return;
            }

            const notes = JSON.parse(data);
            if(id) {
                const note = notes.find(n => n.id == id);
                res.writeHead(200, {"Content-Type" : "application/json"});
                res.end(JSON.stringify(note || {}));
            }
            else {
                res.writeHead(200, {"Content-Type" : "application/json"})
                res.end(JSON.stringify(notes));
            }
        });      
    }

    // CREATE NOTE
    else if(req.method === "POST" && pathname === "/notes") {
        let body = '';
        req.on("data", (chunks) => {
            body += chunks;
        })

        req.on("end", () => {
            if(!body) {
                res.writeHead(403, {"Content-Type" : "text/plain"});
                res.end("No JSON data found!");
                return;
            }

            let newNote = JSON.parse(body);

            fs.readFile(filePath, 'utf-8', (err, data) => {
                if(err) {
                    res.writeHead(500, {"Content-Type" : "text/plain"});
                    res.end("Error reading file");
                    return;
                }
                let notes = JSON.parse(data);
                notes.push(newNote);
                
                fs.writeFile(filePath, JSON.stringify(notes, null, 2), (err) => {
                    if(err) {
                        res.writeHead(404, {"Content-Type" : "text/plain"});
                        res.end("File Not Found");
                        return;
                    }
                    res.writeHead(201, {"Content-Type" : "application/json"});
                    res.end(JSON.stringify({message: "note created"}));
                })
            })
        })
    }

    // UPDATE NOTE
    else if(req.method === "PUT" && pathname === "/notes") {
        const id = url.searchParams.get("id");
        
        if(!id) {
            res.writeHead(403, {"Content-Type" : "text/plain"});
            res.end("No ID found!");
            return;
        }

        let body = '';
        req.on('data', (chunks) => {
            body += chunks;
        });

        req.on('end', () => {
            if(!body) {
                res.writeHead(403, {"Content-Type" : "text/plain"});
                res.end("No body found!");
                return;
            }
            const updatedData = JSON.parse(body);

            fs.readFile('filePath', 'utf-8', (err,data) => {
                if(err) throw err;

                const notes = JSON.parse(data);
                const noteIndex = notes.findIndex(n => n.id == id);

                if(noteIndex == -1) {
                    res.writeHead(403, {"Content-Type" : "text/plain"});
                    res.end("ID not found!");
                    return;
                }

                notes[noteIndex] = {
                    ...notes[noteIndex],
                    ...updatedData
                }

                fs.writeFile('filePath', JSON.stringify(notes, null ,2), (err) => {
                    if(err) throw err;

                    res.writeHead(201, {'Content-Type' : 'application/json'});
                    res.end(JSON.stringify({message: 'note updated'}));
                });
            });
        });
    }

    // DELETE NOTE
    else if(req.method === "DELETE" && pathname == "/notes") {
        const id = url.searchParams.get("id");

        fs.readFile(filePath, 'utf-8', (err,data) => {
            if(err) {
                res.writeHead(404, {"Content-Type" : "text/plain"});
                res.end("Error reading file");
                return;
            }

            if(id) {
                const notes = JSON.parse(data).filter(n => n.id != id);

                fs.writeFile(filePath, JSON.stringify(notes, null, 2), (err) => {
                    if(err) {
                        res.writeHead(404, {"Content-Type" : "text/plain"});
                        res.end("File not found");
                        return;
                    }
                    res.writeHead(201, "Delete Successfull", {"Content-Type" : "application/json"});
                    res.end(data);
                });
            }
            else {
                res.writeHead(403, {"Content-Type" : "text/plain"});
                res.end("NO ID FOUND");
                return;
            }
        })
    }

    else {
        res.writeHead(404, {"Content-Type" : "text/plain"});
        res.end("Route not found");
    }
})

server.listen(3000, () => {
    console.log("Server running on port 3000");
})