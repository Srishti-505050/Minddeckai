import Deck from "../models/Deck.js";
import Flashcard from "../models/Flashcard.js";

export const getDashboardStats = async (req, res) => {
  try {
    const userId = req.user._id;

    // 1. Total Decks
    const totalDecks = await Deck.countDocuments({ user: userId });

    // 2. Get all deck IDs for this user (Flashcard links to Deck, not User)
    const userDeckIds = await Deck.find({ user: userId }).select("_id").lean();
    const deckIds = userDeckIds.map((d) => d._id);

    // 3. Total Flashcards across all user's decks
    const totalFlashcards = await Flashcard.countDocuments({
      deck: { $in: deckIds },
    });

    // 4. Daily Due — flashcards whose nextReview <= end of today
    const endOfToday = new Date();
    endOfToday.setHours(23, 59, 59, 999);

    const dailyDue = await Flashcard.countDocuments({
      deck: { $in: deckIds },
      nextReview: { $lte: endOfToday },
    });

    // 5. Streak — consecutive days (backwards from today) that the user created flashcards
    let streak = 0;
    if (deckIds.length > 0) {
      const flashcards = await Flashcard.find({ deck: { $in: deckIds } })
        .select("createdAt")
        .sort({ createdAt: -1 })
        .lean();

      if (flashcards.length > 0) {
        // Get unique dates (YYYY-MM-DD) sorted descending
        const uniqueDays = [
          ...new Set(
            flashcards.map((f) => f.createdAt.toISOString().slice(0, 10))
          ),
        ].sort((a, b) => (a > b ? -1 : 1));

        // Check if today or yesterday is the most recent activity day
        const today = new Date().toISOString().slice(0, 10);
        const yesterday = new Date(Date.now() - 86400000)
          .toISOString()
          .slice(0, 10);

        if (uniqueDays[0] === today || uniqueDays[0] === yesterday) {
          streak = 1;
          for (let i = 1; i < uniqueDays.length; i++) {
            const prev = new Date(uniqueDays[i - 1]);
            const curr = new Date(uniqueDays[i]);
            const diff = (prev - curr) / 86400000; // difference in days
            if (diff === 1) {
              streak++;
            } else {
              break;
            }
          }
        }
      }
    }

    // 6. Latest Badge
    let latestBadge = "Newbie";
    if (totalFlashcards >= 100) latestBadge = "100 Cards";
    else if (totalFlashcards >= 50) latestBadge = "50 Cards";
    else if (totalFlashcards >= 10) latestBadge = "10 Cards";

    // 7. Recent decks (last 3)
    const recentDecks = await Deck.find({ user: userId })
      .sort({ updatedAt: -1 })
      .limit(3)
      .lean();

    // Attach flashcard count to each recent deck
    const recentDecksWithCount = await Promise.all(
      recentDecks.map(async (deck) => {
        const count = await Flashcard.countDocuments({ deck: deck._id });
        return {
          _id: deck._id,
          title: deck.title,
          cardCount: count,
          updatedAt: deck.updatedAt,
        };
      })
    );

    res.json({
      totalDecks,
      totalFlashcards,
      dailyDue,
      streak,
      latestBadge,
      recentDecks: recentDecksWithCount,
      userName: req.user.name,
    });
  } catch (error) {
    console.error("Dashboard stats error:", error);
    res.status(500).json({ message: "Failed to fetch dashboard stats" });
  }
};
