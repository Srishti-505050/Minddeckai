import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowLeftCircle } from "lucide-react";

const cardVariants = {
  initial: (direction) => ({
    opacity: 0,
    x: direction > 0 ? 120 : -120,
    rotateY: 0,
    scale: 0.96,
  }),
  animate: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 350, damping: 28, duration: 0.5 },
  },
  exit: (direction) => ({
    opacity: 0,
    x: direction < 0 ? 120 : -120,
    rotateY: 0,
    scale: 0.96,
    transition: { type: "spring", stiffness: 180, damping: 20, duration: 0.4 },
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

function GlassCard({ question, answer, onFlip, showAnswer }) {
  return (
    <motion.div
      className="relative rounded-3xl shadow-2xl cursor-pointer min-h-[340px] min-w-[370px] flex items-center justify-center"
      style={{
        perspective: 1200,
        background: "rgba(255,255,255,0.11)",
        boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.32)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1.5px solid rgba(255,255,255,0.20)",
        transition: "box-shadow 0.3s"
      }}
      tabIndex={0}
      onClick={onFlip}
      whileHover={{ scale: 1.02, boxShadow: "0 12px 48px 0 rgba(236, 72, 153, 0.23)" }}
    >
      <motion.div
        className="absolute inset-0 w-full h-full rounded-3xl will-change-transform"
        initial={false}
        animate={showAnswer ? "back" : "front"}
        variants={flipVariants}
        style={{
          transformStyle: "preserve-3d",
        }}
      >
        {/* Front (Question) */}
        <div
          className={`flex flex-col items-center justify-center absolute w-full h-full rounded-3xl select-none`}
          style={{
            background: "linear-gradient(135deg, rgba(232,121,249,0.14) 0%, rgba(99,102,241,0.12) 100%)",
            backfaceVisibility: "hidden",
          }}
        >
          <div className="text-center px-10 py-6">
            <h2 className="font-extrabold text-2xl sm:text-3xl text-indigo-700 bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-indigo-600 drop-shadow">
              {question}
            </h2>
            <div className="mt-8 text-sm text-gray-400 italic">
              Click to reveal answer
            </div>
          </div>
        </div>
        {/* Back (Answer) */}
        <div
          className={`flex flex-col items-center justify-center absolute w-full h-full rounded-3xl select-none`}
          style={{
            background: "linear-gradient(135deg, rgba(236,72,153,0.15) 0%, rgba(217,70,239,0.18) 100%)",
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <div className="text-center px-10 py-6">
            <h3 className="font-extrabold text-xl sm:text-2xl text-pink-700 bg-clip-text text-transparent bg-gradient-to-r from-fuchsia-500 to-pink-500 drop-shadow mb-2">
              {answer}
            </h3>
            <div className="mt-8 text-sm text-gray-400 italic">
              Click to see question
            </div>
          </div>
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
  const [direction, setDirection] = useState(0); // -1: left, 1: right

  if (!flashcards.length) {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-200 via-pink-200 to-yellow-100">
        <div className="bg-white bg-opacity-50 px-8 py-6 rounded-3xl shadow-lg flex flex-col items-center">
          <div className="text-3xl font-bold text-pink-500 mb-2">No Flashcards!</div>
          <div className="text-lg text-gray-700 mb-6">Try uploading a PDF, or go back.</div>
          <button
            onClick={() => navigate(-1)}
            className="inline-flex gap-2 items-center px-6 py-2 rounded-full bg-gradient-to-r from-fuchsia-500 to-pink-500 text-white font-semibold shadow-lg hover:scale-105 active:scale-95 transition"
          >
            <ArrowLeftCircle size={20} /> Back
          </button>
        </div>
      </div>
    );
  }

  const handleFlip = () => setShowAnswer((prev) => !prev);

  const goToPrevious = () => {
    if (currentIndex > 0) {
      setDirection(-1);
      setCurrentIndex((idx) => idx - 1);
      setShowAnswer(false);
    }
  };

  const goToNext = () => {
    if (currentIndex < flashcards.length - 1) {
      setDirection(1);
      setCurrentIndex((idx) => idx + 1);
      setShowAnswer(false);
    }
  };

  return (
    <div
      className="min-h-screen min-w-screen flex flex-col items-center justify-center"
      style={{
        background: "linear-gradient(135deg, #f0abfc 0%, #a5b4fc 55%, #f472b6 100%)",
      }}
    >
      <div className="absolute top-0 left-0 w-full h-full opacity-30 z-0 pointer-events-none"
        style={{
          background: "radial-gradient(circle at 70% 40%, #fff1 0%, #fff0 70%)",
        }}
      />
      <div className="relative flex flex-col items-center z-10">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={cardVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.4, type: "tween" }}
            className="flex flex-col items-center"
          >
            <GlassCard
              question={flashcards[currentIndex]?.question}
              answer={flashcards[currentIndex]?.answer}
              onFlip={handleFlip}
              showAnswer={showAnswer}
            />
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-12 gap-8">
          <button
            onClick={goToPrevious}
            disabled={currentIndex === 0}
            className={`
              px-6 py-2 rounded-xl shadow-lg font-medium flex gap-2 items-center
              transition-all bg-white/60 hover:bg-indigo-100
              ${currentIndex === 0 ? "opacity-30 cursor-not-allowed" : "from-indigo-500 to-fuchsia-400"}
              backdrop-blur
            `}
            tabIndex={currentIndex === 0 ? -1 : 0}
          >
            <ArrowLeft size={22} /> Previous
          </button>
          <div className="flex flex-col items-center">
            <div className="rounded-full px-6 py-1 bg-white/60 font-bold text-indigo-800 text-md drop-shadow">{currentIndex + 1} / {flashcards.length}</div>
          </div>
          <button
            onClick={goToNext}
            disabled={currentIndex === flashcards.length - 1}
            className={`
              px-6 py-2 rounded-xl shadow-lg font-medium flex gap-2 items-center
              transition-all bg-white/60 hover:bg-pink-100
              ${currentIndex === flashcards.length - 1 ? "opacity-30 cursor-not-allowed" : "from-pink-500 to-yellow-400"}
              backdrop-blur
            `}
            tabIndex={currentIndex === flashcards.length - 1 ? -1 : 0}
          >
            Next <ArrowRight size={22} />
          </button>
        </div>
      </div>
      <div className="fixed bottom-8 right-8 z-20">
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