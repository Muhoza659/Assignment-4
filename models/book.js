import mongoose  from "mongoose";
const bookSchema = new mongoose.Schema({
    id : { type: Number, required: true, unique: true },
    title: { type: String, required: true },
    Author: { type: String, required: true },
    publishedyear: { type: number , required: true },
    price: { type: Number, required: true },
    genre: { type: String , required: true},
    created_at: { type: Date , required: true}
});
const Book = mongoose.model("Books", bookSchema);
export default Book;