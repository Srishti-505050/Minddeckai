import mongoose from "mongoose";
import FlashcardSet from "../models/FlashcardSet.js";

/**
 * GET flashcards of a specific deck
 */
export const getFlashcardsByDeck = async (req, res) => {
  try {
    const { deckId } = req.params;

    const deck = await FlashcardSet.findOne({
      _id: deckId,
      userId: new mongoose.Types.ObjectId(req.user.id),
    });

    if (!deck) {
      return res.status(404).json({ message: "Deck not found" });
    }

    res.json(deck.flashcards);
  } catch (err) {
    console.error("Get flashcards error:", err);
    res.status(500).json({ message: "Failed to fetch flashcards" });
  }
};

/**
 * GET all flashcard sets of logged-in user
 */
export const getMyFlashcards = async (req, res) => {
  try {
    const sets = await FlashcardSet.find({
      userId: req.user.id,
    }).sort({ createdAt: -1 });

    res.json(sets);
  } catch (err) {
    console.error("Get my flashcards error:", err);
    res.status(500).json({ message: "Failed to fetch flashcards" });
  }
};





