
const mongoose = require("mongoose");

const themeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true
    },
    description: {
      type: String,
      trim: true,
      default: ""
    },
    colors: {
      primary: { type: String, default: "#6C4AB6" },
      secondary: { type: String, default: "#A084DC" },
      background: { type: String, default: "#F8F6FC" },
      surface: { type: String, default: "#FFFFFF" },
      text: { type: String, default: "#252238" },
      mutedText: { type: String, default: "#777386" },
      accent: { type: String, default: "#E8DDF8" }
    },
    typography: {
      fontFamily: { type: String, default: "Arial, sans-serif" },
      headingFontFamily: { type: String, default: "Arial, sans-serif" }
    },
    backgroundImage: {
      type: String,
      default: ""
    },
    buttonRadius: {
      type: String,
      default: "12px"
    },
    cardRadius: {
      type: String,
      default: "16px"
    },
    cardShadow: {
      type: String,
      default: "0 4px 16px rgba(0, 0, 0, 0.08)"
    }
  },
  { timestamps: true }
);

const Theme = mongoose.model("Theme", themeSchema);

module.exports = Theme;
