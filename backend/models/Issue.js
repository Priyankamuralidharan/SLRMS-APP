const mongoose = require("mongoose");

const issueSchema = new mongoose.Schema({
  bookId: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true },
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
  issueDate: { type: Date, default: Date.now },
  returnDate: Date,
  fine: { type: Number, default: 0 }
});

module.exports = mongoose.model("Issue", issueSchema);
