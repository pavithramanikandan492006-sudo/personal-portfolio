const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json()); // <-- NEW LINE ADD PANNU

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "dbms",
    database: "portfolio"
});

db.connect((err) => {

    if(err){
        console.log("Database Connection Failed");
    }
    else{
        console.log("MySQL Connected");
    }

});

app.get("/", (req, res) => {
    res.send("Portfolio Backend Running");
});

app.get("/projects", (req, res) => {

    const sql = "SELECT * FROM projects";

    db.query(sql, (err, result) => {

        if(err){
            res.send(err);
        }
        else{
            res.json(result);
        }

    });

});

// NEW CONTACT API ADD PANNU
app.post("/contact", (req, res) => {

    const { name, email, message } = req.body;

    const sql =
    "INSERT INTO contacts(name,email,message) VALUES(?,?,?)";

    db.query(
        sql,
        [name, email, message],
        (err, result) => {

            if(err){
                res.status(500).json(err);
            }
            else{
                res.json({
                    message: "Message saved successfully"
                });
            }

        }
    );

});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});