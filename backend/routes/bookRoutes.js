const express = require("express");
const router = express.Router();
const Book = require("../models/Book");

// GET all books
router.get("/", async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST a new book
router.post("/", async (req, res) => {
  try {
    const { title, author } = req.body;
    if (!title || !author)
      return res.status(400).json({ message: "Title and author are required" });

    const book = new Book({ title, author });
    const savedBook = await book.save();
    res.status(201).json(savedBook);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
