const fs = require('fs');
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors({
    origin: "http://127.0.0.1:5501"
}));
app.use(express.json());

//display students
app.get("/api/students", (req,res) => {
    fs.readFile("students.json", 'utf-8', (err,data) => {
        if(err) throw err;
        res.json(JSON.parse(data));
    });
});

//add students
app.post("/api/students", (req,res) => {
    const newStudent = req.body;

    fs.readFile("students.json", "utf-8", (err, data) => {
        if(err) throw err;
        const students = JSON.parse(data);
        students.push(newStudent);

        fs.writeFile("students.json", students, "utf-8", (err) => {
            if(err) throw err;
            res.json({message: "student added!"});
        })
    });
});

app.listen(5500, (e) => {
    if(e) throw e;
    console.log("server started");
})