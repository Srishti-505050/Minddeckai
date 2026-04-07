import express from "express";
import { createDeck, getDecks, getDeckById } from "../controllers/deckController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, createDeck);
router.get("/", authMiddleware, getDecks);
router.get("/:deckId", authMiddleware, getDeckById);

export default router;
