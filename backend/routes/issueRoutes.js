const express = require("express");
const router = express.Router();
const Issue = require("../models/Issue");
const Book = require("../models/Book");

// Issue Book
router.post("/issue", async (req, res) => {
  try {
    const { bookId, studentId } = req.body;

    const book = await Book.findById(bookId);
    if (!book) return res.status(404).json({ message: "Book not found" });
    if (book.available <= 0) return res.status(400).json({ message: "Book not available" });

    book.available -= 1;
    await book.save();

    const issue = await Issue.create({ bookId, studentId });
    res.json(issue);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Return Book
router.post("/return/:id", async (req, res) => {
  try {
    const issue = await Issue.findById(req.params.id);
    if (!issue) return res.status(404).json({ message: "Issue not found" });

    if (!issue.returnDate) {
      issue.returnDate = new Date();
      await issue.save();

      const book = await Book.findById(issue.bookId);
      book.available += 1;
      await book.save();
    }

    res.json(issue);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get All Issues
router.get("/", async (req, res) => {
  try {
    const issues = await Issue.find()
      .populate("bookId", "title author")
      .populate("studentId", "name rollNo");
    res.json(issues);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
