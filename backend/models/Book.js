const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 180 },
  author: { type: String, trim: true, default: "Unknown" },
  isbn: { type: String, trim: true, default: "" },
  totalCopies: { type: Number, required: true, min: 1, default: 1 },
  availableCopies: { type: Number, required: true, min: 0, default: 1 }
}, { timestamps: true });

module.exports = mongoose.model("Book", bookSchema);
