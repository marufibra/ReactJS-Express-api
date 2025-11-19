import express from 'express';
import mysql from 'mysql2'
import cors from 'cors'
import dotenv from 'dotenv'
//import pg from 'pg' install pg

dotenv.config();
const app = express();
app.use(express.json());//allows your app to accept json data
app.use(cors()); //allows other sites to access your app/api


const db = mysql.createConnection({
    // port:3306, //this is the default port no for mysql and could be ignored
    // host:"localhost",
    // user:"root",
    // password:"admin",
    // database:"test",


    port:process.env.DB_PORT,
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
})

app.get("/", (req, res) => {
    return res.json("Hello world");
    //the return statement is not necessary if you have only one statement
    //it only prevent the next statement from executing
})

app.get("/books", (req, res) => {
    const query = "SELECT * FROM books";
    db.query(query, (err, data) => {
        if (err) return res.json(err);
        res.json(data);
    })
})

app.post("/books", (req, res) => {
    const query = "INSERT INTO books(`title`,`desc`,`cover`,`price`) VALUES(?)";
    const values = [
        //parameterized values must follow an order !
        req.body.title,
        req.body.desc,
        req.body.cover,
        req.body.price,
    ];

    db.query(query, [values], (err, data) => {
        if (err) return (res.json(err));
        return res.json("Book has been created successfully.")
    })
})

app.delete("/books/:id", (req, res) => {
    //this creates an endpoint that listens for DELETE requests.
    const bookId = req.params.id;
    const query = "DELETE FROM books WHERE id = ?"

    db.query(query, [bookId], (err, data) => {
        if (err) return res.json(err);
        return res.json("Book has been deleted successfully.");
    })
})

// app.get("/books", (req, res) => {
//     const id = req.query.id;
// });
// valid url
// /books?id=10

app.put("/books/:id", (req, res) => {
    //this creates an endpoint that listens for DELETE requests.
    const bookId = req.params.id;
    const query = "UPDATE books SET `title`=?, `desc`=?, `price`=?, `cover`=? WHERE id=?"
    const values = [
        req.body.title,
        req.body.desc,
        req.body.price,
        req.body.cover,
    ];

    db.query(query, [...values, bookId], (err, data) => {
        if (err) return res.json(err);
        return res.json("Book has been updated successfully.");
    })
})



const port = process.env.PORT || 8800;
// process.env.PORT is provided by render.com
app.listen(port, () => {
  console.log("Server is running on port " + port);
});