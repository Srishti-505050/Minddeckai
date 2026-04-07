import mongoose from "mongoose";

const deckSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    summary: {
      type: String,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Deck", deckSchema);
