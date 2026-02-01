const User = require("../models/User");
const Result = require("../models/Result");
const Quiz = require("../models/Quiz");

// @desc    Get user profile with stats
// @route   GET /api/profile
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Get user statistics
    const results = await Result.find({ userId: req.user.id });
    const totalQuizzes = results.length;
    const passedQuizzes = results.filter((r) => r.passed).length;
    const certificatesEarned = results.filter((r) => r.certificateId).length;

    // Calculate average score
    const averageScore =
      totalQuizzes > 0 ? Math.round(results.reduce((sum, r) => sum + r.score, 0) / totalQuizzes) : 0;

    res.json({
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
      },
      stats: {
        totalQuizzes,
        passedQuizzes,
        certificatesEarned,
        averageScore,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user quiz history
// @route   GET /api/profile/history
exports.getQuizHistory = async (req, res) => {
  try {
    const results = await Result.find({ userId: req.user.id })
      .populate("quizId", "title description category difficulty")
      .sort({ completedAt: -1 })
      .limit(20);

    res.json(results);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user certificates
// @route   GET /api/profile/certificates
exports.getCertificates = async (req, res) => {
  try {
    const certificates = await Result.find({
      userId: req.user.id,
      passed: true,
      certificateId: { $exists: true, $ne: null },
    })
      .populate("quizId", "title description category")
      .sort({ completedAt: -1 });

    res.json(certificates);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get certificate by ID
// @route   GET /api/profile/certificate/:certificateId
exports.getCertificateById = async (req, res) => {
  try {
    const certificate = await Result.findOne({
      certificateId: req.params.certificateId,
      userId: req.user.id,
    }).populate("quizId", "title description category");

    if (!certificate) {
      return res.status(404).json({ message: "Certificate not found" });
    }

    res.json(certificate);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update user profile
// @route   PUT /api/profile
exports.updateProfile = async (req, res) => {
  try {
    const { name } = req.body;

    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (name) user.name = name;

    const updatedUser = await user.save();

    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      createdAt: updatedUser.createdAt,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
