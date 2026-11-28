
const express = require("express");
const router = express.Router();

const {
  getThemes,
  getThemeById,
  createTheme,
  updateTheme,
  deleteTheme
} = require("../controllers/themeController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

router.get("/", getThemes);
router.get("/:id", getThemeById);

router.post("/", authMiddleware, adminMiddleware, createTheme);
router.put("/:id", authMiddleware, adminMiddleware, updateTheme);
router.delete("/:id", authMiddleware, adminMiddleware, deleteTheme);

module.exports = router;
