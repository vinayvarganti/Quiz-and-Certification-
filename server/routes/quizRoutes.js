const express = require("express");
const router = express.Router();
const {
  getAllQuizzes,
  getQuizById,
  getQuizQuestions,
  createQuiz,
  addQuestions,
} = require("../controllers/quizController");
const { protect } = require("../middleware/auth");

router.get("/", getAllQuizzes);
router.get("/:id", getQuizById);
router.get("/:id/questions", protect, getQuizQuestions);
router.post("/", protect, createQuiz);
router.post("/:id/questions", protect, addQuestions);

module.exports = router;
