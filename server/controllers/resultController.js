const Result = require("../models/Result");
const Quiz = require("../models/Quiz");
const Question = require("../models/Question");

// @desc    Submit quiz and calculate result
// @route   POST /api/result/submit
exports.submitQuiz = async (req, res) => {
  try {
    const { quizId, answers } = req.body;
    const userId = req.user.id;

    // Get quiz and questions
    const quiz = await Quiz.findById(quizId);
    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    const questions = await Question.find({ quizId });
    const totalQuestions = questions.length;

    // Calculate score
    let correctCount = 0;
    questions.forEach((question, index) => {
      if (answers[index] === question.correctAnswer) {
        correctCount++;
      }
    });

    const score = Math.round((correctCount / totalQuestions) * 100);
    const passed = score >= quiz.passingScore;

    // Generate certificate ID if passed
    const certificateId = passed
      ? `CERT-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
      : null;

    // Save result
    const result = await Result.create({
      userId,
      quizId,
      score,
      correctCount,
      totalQuestions,
      passed,
      answers,
      certificateId,
    });

    // Populate quiz details
    await result.populate("quizId", "title description");

    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user results
// @route   GET /api/result/user
exports.getUserResults = async (req, res) => {
  try {
    const results = await Result.find({ userId: req.user.id })
      .populate("quizId", "title description category")
      .sort({ completedAt: -1 });

    res.json(results);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get result by ID
// @route   GET /api/result/:id
exports.getResultById = async (req, res) => {
  try {
    const result = await Result.findById(req.params.id).populate("quizId", "title description");

    if (!result) {
      return res.status(404).json({ message: "Result not found" });
    }

    // Check if result belongs to user
    if (result.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
