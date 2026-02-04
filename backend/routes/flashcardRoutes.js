import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  getMyFlashcards,
  getFlashcardsByDeck,
} from "../controllers/flashcardController.js";

const router = express.Router();

router.get("/my", authMiddleware, getMyFlashcards);
router.get("/:deckId", authMiddleware, getFlashcardsByDeck);

export default router;




