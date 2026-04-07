import { generateFlashcardsFromText, generateSummaryFromText } from "../services/aiService.js";
import { extractTextFromPDF } from "../services/pdfService.js";
import Flashcard from "../models/Flashcard.js";
import Deck from "../models/Deck.js";

export const uploadPDF = async (req, res) => {
  try {
    if (!req.file || !req.file.path) {
      return res.status(400).json({ message: "No PDF uploaded or file path missing." });
    }
    if (req.file.mimetype !== "application/pdf") {
      return res.status(400).json({ message: "Only PDF files are allowed." });
    }

    console.log("Received uploaded file:", {
      originalname: req.file.originalname,
      mimetype: req.file.mimetype,
      size: req.file.size,
      path: req.file.path,
    });

    const pdfPath = req.file.path;
    let extractedText = "";

    try {
      extractedText = await extractTextFromPDF(pdfPath);
    } catch (parseError) {
      console.error("PDF text extraction failed:", parseError);
      return res.status(422).json({
        message: "The PDF contains no readable text (it might be a scanned image).",
        suggestion: "Upload a text-based PDF or use OCR before uploading.",
      });
    }

    console.log("Extracted Text from PDF:", extractedText);
    const text = typeof extractedText === "string" ? extractedText.trim() : "";
    if (text.length < 10) {
      return res.status(422).json({
        message: "The PDF contains no readable text (it might be a scanned image).",
        suggestion: "Upload a text-based PDF or use OCR before uploading.",
      });
    }

    let flashcards = [];
    let summary = "";

    try {
      flashcards = await generateFlashcardsFromText(text);
    } catch (fcError) {
      console.error("Flashcard generation failed:", fcError);
      return res.status(500).json({ message: "AI did not return valid flashcards." });
    }

    if (!Array.isArray(flashcards) || flashcards.length === 0) {
      return res.status(500).json({ message: "AI did not return valid flashcards." });
    }

    try {
      summary = await generateSummaryFromText(text);
      console.log("Summary generated");
    } catch (summaryErr) {
      console.error("Summary generation failed:", summaryErr.message);
      summary = "Summary generation failed or was empty.";
    }

    // Create a new Deck for these flashcards
    const deckTitle = req.file.originalname 
      ? req.file.originalname.replace(/\.pdf$/i, "") 
      : "Generated Deck";

    const deck = await Deck.create({
      title: deckTitle,
      user: req.user.id,
      summary: summary,
    });
    console.log("Summary saved");

    // Save flashcards linking to the newly created Deck
    const savedCards = await Flashcard.insertMany(
      flashcards.map((card) => ({
        question: card.question,
        answer: card.answer,
        deck: deck._id,
      }))
    );

    return res.json({
      success: true,
      deck,
      flashcards: savedCards,
      summary,
    });
  } catch (err) {
    console.error("PDF uploadPDF Controller Error:", err);
    return res.status(500).json({ message: "PDF processing failed" });
  }
};