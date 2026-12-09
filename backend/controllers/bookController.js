const Book = require("../models/Book");

exports.getBooks = async (req, res, next) => {
  try {
    const books = await Book.find().sort({ title: 1 });
    res.json({ books });
  } catch (error) { next(error); }
};

exports.createBook = async (req, res, next) => {
  try {
    const { title, author, isbn } = req.body;
    const totalCopies = Number(req.body.totalCopies);
    if (!title || !Number.isInteger(totalCopies) || totalCopies < 1) {
      return res.status(400).json({ message: "A title and a positive whole-number copy count are required." });
    }
    const book = await Book.create({
      title: String(title).trim(),
      author: String(author || "Unknown").trim(),
      isbn: String(isbn || "").trim(),
      totalCopies,
      availableCopies: totalCopies
    });
    res.status(201).json({ book });
  } catch (error) { next(error); }
};

exports.deleteBook = async (req, res, next) => {
  try {
    const Transaction = require("../models/Transaction");
    const active = await Transaction.exists({ book: req.params.id, status: "borrowed" });
    if (active) return res.status(409).json({ message: "This book has active loans and cannot be deleted." });
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found." });
    res.json({ message: "Book deleted." });
  } catch (error) { next(error); }
};
