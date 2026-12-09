const router = require("express").Router();
const controller = require("../controllers/memberController");
const auth = require("../middleware/authMiddleware");

router.get("/", auth, controller.getMembers);
router.post("/", auth, controller.registerMember);
router.get("/verify/:id", auth, controller.verifyMember);

module.exports = router;
