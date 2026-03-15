const http = require("http");
const fs = require("fs");
const path = require("path");

// File path (safe absolute path)
const filePath = path.join(__dirname, "notes.json");

const server = http.createServer((req, res) => {
  // Parse URL
  const url = new URL(req.url, `http://${req.headers.host}`);
  const pathname = url.pathname;
  const id = url.searchParams.get("id");

  // Helper → Send JSON response
  const sendJSON = (status, data) => {
    res.writeHead(status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(data));
  };

  // ==============================
  // ROUTE 1 → HOME
  // ==============================
  if (req.method === "GET" && pathname === "/") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Welcome to Notes API 🚀");
  }

  // ==============================
  // ROUTE 2 → GET NOTES / SINGLE NOTE
  // ==============================
  else if (req.method === "GET" && pathname === "/notes") {
    fs.readFile(filePath, "utf8", (err, data) => {
      if (err) {
        return sendJSON(500, { error: "Error reading notes file" });
      }

      let notes = [];

      try {
        notes = JSON.parse(data);
      } catch {
        return sendJSON(500, { error: "Invalid JSON format" });
      }

      // If ID provided → return single note
      if (id) {
        const note = notes.find((n) => n.id == id);
        return sendJSON(200, note || {});
      }

      // Else → return all notes
      sendJSON(200, notes);
    });
  }

  // ==============================
  // ROUTE 3 → CREATE NOTE
  // ==============================
  else if (req.method === "POST" && pathname === "/notes") {
    let body = "";

    // Receive data stream
    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    // When data finished
    req.on("end", () => {
      let newNote;

      // Parse JSON safely
      try {
        newNote = JSON.parse(body);
      } catch {
        return sendJSON(400, { error: "Invalid JSON body" });
      }

      // Read existing notes
      fs.readFile(filePath, "utf8", (err, data) => {
        if (err) {
          return sendJSON(500, { error: "Error reading notes file" });
        }

        let notes = [];

        try {
          notes = JSON.parse(data);
        } catch {
          return sendJSON(500, { error: "Invalid JSON format" });
        }

        // Push new note
        notes.push(newNote);

        // Save back to file
        fs.writeFile(
          filePath,
          JSON.stringify(notes, null, 2),
          (err) => {
            if (err) {
              return sendJSON(500, { error: "Error saving note" });
            }

            sendJSON(201, {
              message: "Note added successfully ✅",
              note: newNote,
            });
          }
        );
      });
    });
  }

  // ==============================
  // ROUTE 4 → 404 NOT FOUND
  // ==============================
  else {
    sendJSON(404, { error: "Route not found" });
  }
});

// ==============================
// START SERVER
// ==============================
server.listen(3000, () => {
  console.log("Server running on http://localhost:3000 🚀");
});