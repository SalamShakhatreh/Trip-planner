
const mongoose = require("mongoose");
const Theme = require("../models/Theme");
const Destination = require("../models/Destination");

const getThemes = async (req, res) => {
  try {
    const themes = await Theme.find().sort({ createdAt: -1 });
    return res.status(200).json(themes);
  } catch (error) {
    console.error("Get themes error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

const getThemeById = async (req, res) => {
  try {
    if (!mongoose.isObjectIdOrHexString(req.params.id)) {
      return res.status(400).json({ message: "Invalid theme ID" });
    }

    const theme = await Theme.findById(req.params.id);

    if (!theme) {
      return res.status(404).json({ message: "Theme not found" });
    }

    return res.status(200).json(theme);
  } catch (error) {
    console.error("Get theme error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

const createTheme = async (req, res) => {
  try {
    const {
      name,
      slug,
      description,
      colors,
      typography,
      backgroundImage,
      buttonRadius,
      cardRadius,
      cardShadow
    } = req.body;

    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof slug !== "string" ||
      !slug.trim()
    ) {
      return res.status(400).json({
        message: "Theme name and slug are required"
      });
    }

    const newTheme = await Theme.create({
      name: name.trim(),
      slug: slug.trim().toLowerCase(),
      description,
      colors,
      typography,
      backgroundImage,
      buttonRadius,
      cardRadius,
      cardShadow
    });

    return res.status(201).json(newTheme);
  } catch (error) {
    console.error("Create theme error:", error);

    if (error.code === 11000) {
      return res.status(409).json({
        message: "A theme with this slug already exists"
      });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: "Invalid theme data"
      });
    }

    return res.status(500).json({ message: "Internal server error" });
  }
};

const updateTheme = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isObjectIdOrHexString(id)) {
      return res.status(400).json({ message: "Invalid theme ID" });
    }

    const allowedFields = [
      "name",
      "slug",
      "description",
      "colors",
      "typography",
      "backgroundImage",
      "buttonRadius",
      "cardRadius",
      "cardShadow"
    ];

    const updateData = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    }

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        message: "No valid fields provided for update"
      });
    }

    if (updateData.name !== undefined) {
      if (typeof updateData.name !== "string" || !updateData.name.trim()) {
        return res.status(400).json({ message: "Invalid theme name" });
      }
      updateData.name = updateData.name.trim();
    }

    if (updateData.slug !== undefined) {
      if (typeof updateData.slug !== "string" || !updateData.slug.trim()) {
        return res.status(400).json({ message: "Invalid theme slug" });
      }
      updateData.slug = updateData.slug.trim().toLowerCase();
    }

    const updatedTheme = await Theme.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!updatedTheme) {
      return res.status(404).json({ message: "Theme not found" });
    }

    return res.status(200).json(updatedTheme);
  } catch (error) {
    console.error("Update theme error:", error);

    if (error.code === 11000) {
      return res.status(409).json({
        message: "A theme with this slug already exists"
      });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: "Invalid theme data"
      });
    }

    return res.status(500).json({ message: "Internal server error" });
  }
};

const deleteTheme = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isObjectIdOrHexString(id)) {
      return res.status(400).json({ message: "Invalid theme ID" });
    }

    const theme = await Theme.findById(id);

    if (!theme) {
      return res.status(404).json({ message: "Theme not found" });
    }

    const assignedDestination = await Destination.findOne({
      theme: theme.slug
    });

    if (assignedDestination) {
      return res.status(409).json({
        message: "Cannot delete a theme that is assigned to destinations"
      });
    }

    await Theme.findByIdAndDelete(id);

    return res.status(200).json({
      message: "Theme deleted successfully"
    });
  } catch (error) {
    console.error("Delete theme error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = {
  getThemes,
  getThemeById,
  createTheme,
  updateTheme,
  deleteTheme
};
