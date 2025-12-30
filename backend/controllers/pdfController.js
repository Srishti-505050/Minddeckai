import { extractTextFromPDF } from "../services/pdfService.js";
import { generateFlashcards } from "../services/aiService.js";

export const uploadPDF = async (req, res) => {
  try {
    // 1. Check PDF
    if (!req.file) {
      return res.status(400).json({ message: "No PDF uploaded" });
    }

    // 2. Extract text
    const extractedText = await extractTextFromPDF(req.file.path);

    // 3. Generate flashcards (limit text for safety)
    const aiResponse = await generateFlashcards(
      extractedText.slice(0, 2000)
    );

    // 4. Success response
    return res.json({
      message: "AI flashcards generated",
      response: aiResponse
    });

  } catch (error) {
    console.error("PDF Controller Error:", error);

    return res.status(500).json({
      message: "AI pipeline error",
      error: error.message
    });
  }
};


  





  