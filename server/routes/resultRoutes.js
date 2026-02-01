const express = require("express");
const router = express.Router();
const { submitQuiz, getUserResults, getResultById } = require("../controllers/resultController");
const { protect } = require("../middleware/auth");

router.post("/submit", protect, submitQuiz);
router.get("/user", protect, getUserResults);
router.get("/:id", protect, getResultById);

module.exports = router;
