import Flashcard from "../models/Flashcard.js";

export const createFlashcard = async (req, res) => {
  try {
    const { deckId, question, answer } = req.body;

    if (!deckId || !question || !answer) {
      return res.status(400).json({ message: "All fields required" });
    }

    const card = await Flashcard.create({
      deck: deckId,
      question,
      answer,
    });

    res.status(201).json(card);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const getFlashcards = async (req, res) => {
  try {
    const cards = await Flashcard.find({ deck: req.params.deckId });
    res.json(cards);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
