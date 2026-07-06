"use client";

import { useState } from "react";
import { Flashcard, MCQ } from "./Flashcard";
import { motion, AnimatePresence } from "motion/react";
import { CaretDown } from "@phosphor-icons/react";

export interface Deck {
  name: string;
  mcqs: MCQ[];
}

interface FlashcardDeckProps {
  decks: Deck[];
}

export function FlashcardDeck({ decks }: FlashcardDeckProps) {
  const [selectedDeckIndex, setSelectedDeckIndex] = useState(0);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const activeDeck = decks[selectedDeckIndex];
  const activeCard = activeDeck?.mcqs[currentCardIndex];

  const handleNext = () => {
    if (currentCardIndex < activeDeck.mcqs.length - 1) {
      setCurrentCardIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentCardIndex > 0) {
      setCurrentCardIndex((prev) => prev - 1);
    }
  };

  const handleDeckSelect = (index: number) => {
    setSelectedDeckIndex(index);
    setCurrentCardIndex(0);
    setIsMenuOpen(false);
  };

  if (!activeDeck || !activeCard) return null;

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col min-h-[100dvh] pt-12 pb-24 px-4">
      {/* Header / Selector */}
      <header className="mb-12 flex flex-col items-center relative z-10">
        <div className="inline-flex flex-col items-center relative">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex items-center gap-2 px-6 py-3 rounded-full liquid-glass text-lg font-medium tracking-wide hover:border-white/20 transition-all"
          >
            {activeDeck.name}
            <CaretDown weight="bold" className={`w-4 h-4 transition-transform duration-300 ${isMenuOpen ? "rotate-180" : ""}`} />
          </button>

          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                className="absolute top-full mt-4 w-64 max-h-[60vh] overflow-y-auto liquid-glass rounded-2xl p-2 shadow-2xl custom-scrollbar"
              >
                {decks.map((deck, idx) => (
                  <button
                    key={deck.name}
                    onClick={() => handleDeckSelect(idx)}
                    className={`w-full text-left px-4 py-3 rounded-xl transition-colors ${
                      idx === selectedDeckIndex
                        ? "bg-white/10 text-white"
                        : "text-white/60 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {deck.name}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-8 flex items-center gap-4">
          <div className="h-1 w-48 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-white/80 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${((currentCardIndex + 1) / activeDeck.mcqs.length) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          <span className="font-mono text-sm text-white/50 uppercase tracking-widest">
            {currentCardIndex + 1} / {activeDeck.mcqs.length}
          </span>
        </div>
      </header>

      {/* Main Card Area */}
      <main className="flex-1 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${selectedDeckIndex}-${currentCardIndex}`}
            initial={{ opacity: 0, x: 20, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="w-full"
          >
            <Flashcard
              card={activeCard}
              onNext={handleNext}
              onPrev={handlePrev}
              hasNext={currentCardIndex < activeDeck.mcqs.length - 1}
              hasPrev={currentCardIndex > 0}
            />
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
