const router = require("express").Router();
const controller = require("../controllers/transactionController");
const auth = require("../middleware/authMiddleware");

router.get("/", auth, controller.getTransactions);
router.post("/borrow", auth, controller.borrowBook);
router.patch("/:id/return", auth, controller.returnBook);

module.exports = router;
