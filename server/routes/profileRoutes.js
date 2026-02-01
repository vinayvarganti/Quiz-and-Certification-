const express = require("express");
const router = express.Router();
const {
  getProfile,
  getQuizHistory,
  getCertificates,
  getCertificateById,
  updateProfile,
} = require("../controllers/profileController");
const { protect } = require("../middleware/auth");

router.get("/", protect, getProfile);
router.get("/history", protect, getQuizHistory);
router.get("/certificates", protect, getCertificates);
router.get("/certificate/:certificateId", protect, getCertificateById);
router.put("/", protect, updateProfile);

module.exports = router;
