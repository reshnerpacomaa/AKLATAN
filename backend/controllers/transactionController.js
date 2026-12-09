const Member = require("../models/Member");
const Book = require("../models/Book");
const Transaction = require("../models/Transaction");

exports.getTransactions = async (req, res, next) => {
  try {
    const transactions = await Transaction.find()
      .populate("member", "name libraryId")
      .populate("book", "title author")
      .sort({ createdAt: -1 });
    res.json({ transactions });
  } catch (error) { next(error); }
};

exports.borrowBook = async (req, res, next) => {
  try {
    const { libraryId, bookId, dueDate } = req.body;
    if (!libraryId || !bookId || !dueDate) {
      return res.status(400).json({ message: "Member ID, book and due date are required." });
    }
    const parsedDueDate = new Date(dueDate);
    if (Number.isNaN(parsedDueDate.getTime()) || parsedDueDate <= new Date()) {
      return res.status(400).json({ message: "Due date must be a valid future date." });
    }

    const member = await Member.findOne({ libraryId: String(libraryId).trim() });
    if (!member) return res.status(404).json({ message: "Registered member not found." });

    // Atomic decrement prevents borrowing beyond the available copy count.
    const book = await Book.findOneAndUpdate(
      { _id: bookId, availableCopies: { $gt: 0 } },
      { $inc: { availableCopies: -1 } },
      { new: true }
    );
    if (!book) return res.status(409).json({ message: "Book not found or no copies are available." });

    try {
      const transaction = await Transaction.create({
        member: member._id,
        book: book._id,
        dueDate: parsedDueDate,
        processedBy: req.user.id
      });
      await transaction.populate([{ path: "member", select: "name libraryId" }, { path: "book", select: "title author" }]);
      res.status(201).json({ transaction });
    } catch (error) {
      await Book.updateOne({ _id: book._id }, { $inc: { availableCopies: 1 } });
      throw error;
    }
  } catch (error) { next(error); }
};

exports.returnBook = async (req, res, next) => {
  try {
    const transaction = await Transaction.findOneAndUpdate(
      { _id: req.params.id, status: "borrowed" },
      { $set: { status: "returned", returnedAt: new Date() } },
      { new: true }
    ).populate([{ path: "member", select: "name libraryId" }, { path: "book", select: "title author" }]);

    if (!transaction) return res.status(404).json({ message: "Active transaction not found." });

    await Book.updateOne({ _id: transaction.book._id }, { $inc: { availableCopies: 1 } });
    res.json({ transaction });
  } catch (error) { next(error); }
};
