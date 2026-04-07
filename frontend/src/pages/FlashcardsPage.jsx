import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Reply } from "lucide-react";

const cardVariants = {
  initial: (direction) => ({
    opacity: 0,
    x: direction > 0 ? 150 : -150,
    rotateY: 0,
    scale: 0.96,
  }),
  animate: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 350, damping: 24, duration: 0.5 },
  },
  exit: (direction) => ({
    opacity: 0,
    x: direction < 0 ? 150 : -150,
    rotateY: 0,
    scale: 0.96,
    transition: { type: "spring", stiffness: 180, damping: 18, duration: 0.4 },
  }),
};

const flipVariants = {
  front: {
    rotateY: 0,
    transition: { duration: 0.5, ease: [0.45, 0, 0.55, 1] },
  },
  back: {
    rotateY: 180,
    transition: { duration: 0.5, ease: [0.45, 0, 0.55, 1] },
  },
};

function GlassCard({ isAnswer, question, answer, onFlip, showAnswer }) {
  return (
    <motion.div
      className="relative rounded-3xl shadow-2xl cursor-pointer min-h-[320px] min-w-[340px] flex items-center justify-center"
      style={{
        perspective: 1200,
        background: "rgba(255,255,255,0.08)",
        boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.25)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1.5px solid rgba(255,255,255,0.20)",
      }}
      onClick={onFlip}
      tabIndex={0}
    >
      <motion.div
        className="absolute w-full h-full px-10 py-8 flex flex-col items-center justify-center"
        style={{
          backfaceVisibility: "hidden",
          fontWeight: 700,
          fontSize: "1.2rem",
          color: "#25153E",
        }}
        variants={flipVariants}
        initial={false}
        animate={showAnswer ? "back" : "front"}
      >
        {/* Question Side */}
        <div
          className={`flex flex-col gap-4 items-center transition-opacity duration-400 ${
            showAnswer ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          <span className="uppercase tracking-widest bg-indigo-100 rounded px-2 py-1 text-xs font-bold mb-2 text-indigo-700">
            Question
          </span>
          <div className="text-2xl md:text-3xl text-center text-gray-900 drop-shadow">
            {question}
          </div>
          <span className="pt-10 text-xs text-gray-500 animate-pulse">
            Tap to reveal answer
          </span>
        </div>
        {/* Answer Side */}
        <div
          className={`flex flex-col gap-4 items-center absolute inset-0 transition-opacity duration-400 ${
            showAnswer ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
          style={{ transform: "rotateY(180deg)" }}
        >
          <span className="uppercase tracking-widest bg-pink-100 rounded px-2 py-1 text-xs font-bold mb-2 text-rose-700">
            Answer
          </span>
          <div className="text-2xl md:text-3xl text-center text-indigo-900 drop-shadow-lg">
            {answer}
          </div>
          <span className="pt-8 text-xs text-gray-500 flex items-center gap-1">
            <Reply size={16} /> Tap to show question
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function FlashcardsPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const flashcards = location.state?.flashcards || [];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [direction, setDirection] = useState(0);

  if (!Array.isArray(flashcards) || flashcards.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center" style={{
        background: "linear-gradient(135deg, #c084fc 0%, #f472b6 40%, #facc15 98%)",
      }}>
        <div className="p-10 bg-white bg-opacity-40 shadow-2xl rounded-3xl flex flex-col items-center backdrop-blur-lg">
          <h2 className="text-3xl font-bold text-indigo-900 mb-2">No Flashcards Found</h2>
          <p className="mb-4 text-gray-700 text-center">Go to Dashboard and upload text or PDF to generate flashcards.</p>
          <button
            onClick={() => navigate(-1)}
            className="px-6 py-2 rounded-lg bg-gradient-to-r from-violet-500 to-pink-500 text-white font-bold shadow hover:scale-105 transition"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const goToPrevious = () => {
    if (currentIndex > 0) {
      setShowAnswer(false);
      setDirection(-1);
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const goToNext = () => {
    if (currentIndex < flashcards.length - 1) {
      setShowAnswer(false);
      setDirection(1);
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handleFlip = () => setShowAnswer((v) => !v);

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-2"
      style={{
        background:
          "radial-gradient(ellipse at 40% 60%, #fdf6ff 0%, #c084fc 30%, #f472b6 70%, #facc15 100%)",
        minHeight: "100vh",
        transition: "background 0.8s",
      }}
    >
      <div className="mb-6">
        <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-800 via-fuchsia-600 to-amber-400 drop-shadow-lg tracking-tight">
          Flashcards
        </h1>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center w-full">
        <AnimatePresence
          mode="wait"
          initial={false}
          custom={direction}
        >
          <motion.div
            key={currentIndex}
            variants={cardVariants}
            custom={direction}
            initial="initial"
            animate="animate"
            exit="exit"
            className="mx-auto"
          >
            <GlassCard
              question={flashcards[currentIndex]?.question}
              answer={flashcards[currentIndex]?.answer}
              onFlip={handleFlip}
              showAnswer={showAnswer}
            />
          </motion.div>
        </AnimatePresence>

        <div className="flex justify-between items-center mt-12 gap-8">
          <button
            onClick={goToPrevious}
            disabled={currentIndex === 0}
            className={`
              px-6 py-2 rounded-xl shadow-lg font-medium flex gap-2 items-center
              transition-all bg-white/50 hover:bg-indigo-100
              ${currentIndex === 0 ? "opacity-40 cursor-not-allowed" : "from-indigo-500 to-fuchsia-400"}
              backdrop-blur
            `}
            tabIndex={currentIndex === 0 ? -1 : 0}
          >
            <ArrowLeft size={22} /> Previous
          </button>
          <div className="flex flex-col items-center">
            <div className="rounded-full px-6 py-1 bg-white/40 font-bold text-indigo-800 text-md drop-shadow">{currentIndex + 1} / {flashcards.length}</div>
          </div>
          <button
            onClick={goToNext}
            disabled={currentIndex === flashcards.length - 1}
            className={`
              px-6 py-2 rounded-xl shadow-lg font-medium flex gap-2 items-center
              transition-all bg-white/50 hover:bg-pink-100
              ${currentIndex === flashcards.length - 1 ? "opacity-40 cursor-not-allowed" : "from-pink-500 to-yellow-400"}
              backdrop-blur
            `}
            tabIndex={currentIndex === flashcards.length - 1 ? -1 : 0}
          >
            Next <ArrowRight size={22} />
          </button>
        </div>
      </div>
      <div className="fixed bottom-8 right-8">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-fuchsia-500 to-pink-500 text-white font-semibold drop-shadow-xl shadow-lg hover:scale-105 active:scale-95 transition text-sm"
        >
          <ArrowLeft size={18} /> Back
        </button>
      </div>
    </div>
  );
}