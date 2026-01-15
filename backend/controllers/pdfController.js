import fs from "fs";
import { createRequire } from "module";
import { generateFlashcards } from "../services/aiService.js";

const require = createRequire(import.meta.url);

// ✅ CORRECT way (pdf-parse@1.1.1)
const pdfParse = require("pdf-parse");

export const uploadPDF = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No PDF uploaded" });
    }

    const buffer = fs.readFileSync(req.file.path);

    // ✅ THIS WILL WORK NOW
    const pdfData = await pdfParse(buffer);

    const text = pdfData.text.slice(0, 8000);

    const aiResponse = await generateFlashcards(text);

    res.json({
      message: "PDF processed successfully",
      flashcards: aiResponse,
    });
  } catch (error) {
    console.error("❌ PDF Controller Error:", error);
    res.status(500).json({
      message: "AI pipeline error",
      error: error.message,
    });
  }
};









  





  