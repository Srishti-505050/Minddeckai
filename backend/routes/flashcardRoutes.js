import express from "express";
import {
  createFlashcard,
  getFlashcards,
} from "../controllers/flashcardController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, createFlashcard);
router.get("/:deckId", authMiddleware, getFlashcards);

export default router;
