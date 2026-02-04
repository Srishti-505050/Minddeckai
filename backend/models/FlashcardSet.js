import mongoose from "mongoose";

const flashcardSchema = new mongoose.Schema({
  question: {
    type: String,
    required: true,
  },
  answer: {
    type: String,
    required: true,
  },
});

const flashcardSetSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  source: {
    type: String,
    default: "pdf",
  },
  flashcards: [flashcardSchema],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("FlashcardSet", flashcardSetSchema);
