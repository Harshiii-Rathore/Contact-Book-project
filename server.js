const express = require("express");
const mysql = require("mysql2");

const app = express();

app.use(express.json());
app.use(express.static("public"));


// MySQL Connection

const db = mysql.createConnection({

host: "localhost",
user: "root",
password: "harshita20",   // put your mysql password
database: "contact_book"

});


db.connect((err)=>{

if(err){

console.log(err);

}
else{

console.log("MySQL Connected");

}

});



// ADD CONTACT

app.post("/add", (req,res)=>{

const { name, email, phone } = req.body;

const sql = "INSERT INTO contacts (name,email,phone) VALUES (?,?,?)";

db.query(sql, [name,email,phone], (err,result)=>{

if(err){

console.log(err);
res.send("Error");

}
else{

res.send("Contact Added");

}

});

});



// GET CONTACTS

app.get("/contacts", (req,res)=>{

db.query("SELECT * FROM contacts", (err,result)=>{

if(err){

console.log(err);
res.send("Error");

}
else{

res.json(result);

}

});

});



// DELETE CONTACT

app.delete("/delete/:id", (req,res)=>{

db.query(

"DELETE FROM contacts WHERE id=?",

[req.params.id],

()=>{

res.send("Deleted");

}

);

});



// UPDATE CONTACT

app.put("/update/:id", (req,res)=>{

const { name,email,phone } = req.body;

db.query(

"UPDATE contacts SET name=?, email=?, phone=? WHERE id=?",

[name,email,phone,req.params.id],

()=>{

res.send("Updated");

}

);

});



app.listen(3000, ()=>{

console.log("Server running on port 3000");

});