import { generateFlashcardsFromText } from "../services/aiService.js";
import {extractTextFromPDF} from "../services/pdfService.js";
import Flashcard from "../models/Flashcard.js";

export const uploadPDF = async (req, res) => {
  try {
    const pdfPath = req.file.path;

    const text = await extractTextFromPDF(pdfPath);

    
const flashcards = await generateFlashcardsFromText(text);
    const savedCards = await Flashcard.insertMany(
      flashcards.map(card => ({
        question: card.question,
        answer: card.answer,
        user: req.user.id
      }))
    );

    res.json({
      success: true,
      count: savedCards.length,
      flashcards: savedCards
    });

  } catch (err) {
    console.error("PDF Controller Error:", err);
    res.status(500).json({ message: "PDF processing failed" });
  }
};










  





  