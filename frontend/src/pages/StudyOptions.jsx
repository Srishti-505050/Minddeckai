import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { BookOpen, Layers } from "lucide-react";

const cardList = [
  {
    title: "Summarised Notes",
    description: "Quickly get the essential points.",
    icon: <Layers size={48} className="text-indigo-600" />,
    key: "notes",
    path: "/notes",
  },
  {
    title: "Flashcards",
    description: "Practice using active recall and spaced repetition!",
    icon: <BookOpen size={48} className="text-rose-600" />,
    key: "flashcards",
    path: "/flashcards",
  },
];

export default function StudyOptions() {
  const location = useLocation();
  const navigate = useNavigate();
  const flashcards = location.state?.flashcards || [];

  const deckId = location.state?.deckId;

  // Handles navigation based on card selection
  const handleCardClick = (card) => {
    if (card.key === "flashcards") {
      navigate("/flashcards", { state: { flashcards } });
    } else if (card.key === "notes") {
      if (deckId) {
        navigate(`/summary/${deckId}`);
      } else {
        alert("No deck associated with this session.");
      }
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{
        background:
          "linear-gradient(135deg, #e0e7ff 0%, #f0abfc 50%, #f472b6 100%)",
      }}
    >
      <div className="bg-white bg-opacity-60 shadow-2xl rounded-3xl px-10 py-14 max-w-2xl mx-auto flex flex-col items-center">
        <h2 className="mb-8 text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-pink-600 to-indigo-600">
          Choose Your Study Mode
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {cardList.map((card) => (
            <button
              key={card.key}
              className={`
                group relative flex flex-col items-center justify-center rounded-2xl
                bg-white bg-opacity-90 p-8 w-64 shadow-lg transition-transform
                hover:-translate-y-2 hover:scale-105 hover:shadow-xl focus:outline-none
                border-2 border-transparent hover:border-pink-400
                hover:bg-pink-50 cursor-pointer
                `}
              onClick={() => handleCardClick(card)}
            >
              <div className="mb-4">{card.icon}</div>
              <span className="text-2xl font-bold mb-2 text-gray-800 group-hover:text-pink-600 transition-colors duration-200">
                {card.title}
              </span>
              <span className="text-md text-gray-600">
                {card.description}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}