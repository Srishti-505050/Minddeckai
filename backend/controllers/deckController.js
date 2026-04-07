import Deck from "../models/Deck.js";

export const createDeck = async (req, res) => {
  try {
    const { title } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Deck title required" });
    }

    const deck = await Deck.create({
      title,
      user: req.user._id,
    });

    res.status(201).json(deck);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const getDecks = async (req, res) => {
  try {
    const decks = await Deck.find({ user: req.user._id });
    res.json(decks);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const getDeckById = async (req, res) => {
  try {
    const { deckId } = req.params;
    const deck = await Deck.findOne({ _id: deckId, user: req.user._id });

    if (!deck) {
      return res.status(404).json({ message: "Deck not found" });
    }

    res.json(deck);
  } catch (error) {
    console.error("Get deck by ID error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
