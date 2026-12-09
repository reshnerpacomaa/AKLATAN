const router = require("express").Router();
const controller = require("../controllers/bookController");
const auth = require("../middleware/authMiddleware");

router.get("/", auth, controller.getBooks);
router.post("/", auth, controller.createBook);
router.delete("/:id", auth, controller.deleteBook);

module.exports = router;
