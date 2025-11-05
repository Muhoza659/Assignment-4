import express from "express" ;
import mongoose from "mongoose" ;
import dotenv from "dotenv" ;
dotenv.config() ;
const app = express() ;
app.use (express.jsons()) ;
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("Connected to MongoDB"))
.catch(err => console.error("Error connecting to MongoDB:", err)) ;
app.get("/", (req, res) => {
    res.send("Welcome to the Books API") ;
}) ;
const PORT = process.env.PORT || 5000 ;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`)) ;

import Books from "./models/book.js" ;
app.post("/books", async (req, res) => {
    try {
        const Books = new Books(req.body) ;
        const savedBook = await Books.save() ;
        res.status(201).json(savedBook) ;
    } catch (err) {
        res.status(400).json({ message: err.message }) ;
    }
}) ;
app.get("/books", async (req, res) => {
        const books = await Books.find() ;
        res.json(books) ;
}) ;

app.get("/books/:id", async (req, res) => {
    try {
        const book = await Books.findById(req.params.id) ;
        if (!book) return res.status(404).json({ message: "Book not found" }) ;
        res.json(book) ;
    } catch (err) {
        res.status(500).json({ message: err.message }) ;
    }

}) ;

app.put("/books/:id", async (req, res) => {
    try {
        const updatedBook = await Books.findByIdAndUpdate(req.params.id, req.body, { new: true }) ;
        req.json(updatedBook) ;
    } catch (err) {
        res.status(400).json({ message: err.message }) ;
    }
}) ;

app.delete("/books/:id", async (req, res) => {
    try {
        await Books.findByIdAndDelete(req.params.id) ;
        res.json({ message: "Book deleted" }) ;
    } catch (err) {
        res.status(500).json({ message: err.message }) ;
    }
}) ;