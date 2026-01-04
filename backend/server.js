const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose
  .connect("mongodb://127.0.0.1:27017/slrms")
  .then(() => console.log("MongoDB Connected ✅"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Book Schema
const bookSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  author: { type: String, required: true, trim: true },
  year: { type: Number, required: true, min: 0 },
  status: { type: String, default: "pending", trim: true },
});

const Book = mongoose.model("Book", bookSchema);

// Test route
app.get("/", (req, res) => res.send("SLRMS Backend Running 🚀"));

// Get all books
app.get("/api/books", async (req, res) => {
  try { const books = await Book.find(); res.json(books); }
  catch (err) { res.status(500).json({ error: err.message }); }
});

// Get book by ID
app.get("/api/books/:id", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json(book);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Add new book
app.post("/api/books", async (req, res) => {
  try { const savedBook = await new Book(req.body).save(); res.status(201).json(savedBook); }
  catch (err) { res.status(400).json({ error: err.message }); }
});

// Update book
app.put("/api/books/:id", async (req, res) => {
  console.log("PUT ID:", req.params.id);
  try {
    const updatedBook = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!updatedBook) return res.status(404).json({ message: "Book not found" });
    res.json({ message: "Book updated successfully ✅", id: req.params.id, updatedData: updatedBook });
  } catch (err) { res.status(400).json({ error: err.message }); }
});

// Delete book
app.delete("/api/books/:id", async (req, res) => {
  console.log("DELETE ID:", req.params.id);
  try {
    const deletedBook = await Book.findByIdAndDelete(req.params.id);
    if (!deletedBook) return res.status(404).json({ message: "Book not found" });
    res.json({ message: "Book deleted successfully 🗑️", id: req.params.id });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Start server
const PORT = 4000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
