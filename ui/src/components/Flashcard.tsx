"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { CheckCircle, XCircle } from "@phosphor-icons/react";

export interface MCQ {
  id: string;
  question: string;
  options: string[];
  correct_index: number;
  explanation: string;
}

interface FlashcardProps {
  card: MCQ;
  onNext: () => void;
  onPrev: () => void;
  hasPrev: boolean;
  hasNext: boolean;
}

export function Flashcard({ card, onNext, onPrev, hasPrev, hasNext }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  // Reset state when card changes
  // Using a key prop on the parent will remount, but just in case:
  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleOptionClick = (e: React.MouseEvent, index: number) => {
    e.stopPropagation();
    if (!isFlipped) {
      setSelectedOption(index);
      setIsFlipped(true);
    }
  };

  const getOptionStyle = (index: number) => {
    if (!isFlipped) {
      return selectedOption === index ? "bg-white/10" : "hover:bg-white/5";
    }
    if (index === card.correct_index) {
      return "bg-emerald-500/20 border-emerald-500/50 text-emerald-100";
    }
    if (selectedOption === index && index !== card.correct_index) {
      return "bg-red-500/20 border-red-500/50 text-red-100";
    }
    return "opacity-50 grayscale";
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto h-[500px] perspective-1000">
      <motion.div
        className="w-full h-full preserve-3d cursor-pointer"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        onClick={handleFlip}
      >
        {/* Front */}
        <div className="absolute w-full h-full backface-hidden liquid-glass rounded-3xl p-8 flex flex-col shadow-2xl">
          <div className="mb-8">
            <span className="text-xs font-mono tracking-widest uppercase text-white/50 mb-2 block">
              Question
            </span>
            <h2 className="text-2xl md:text-3xl font-medium leading-tight text-white">
              {card.question}
            </h2>
          </div>
          
          <div className="flex-1 flex flex-col gap-3 justify-center">
            {card.options.map((opt, idx) => (
              <div
                key={idx}
                onClick={(e) => handleOptionClick(e, idx)}
                className={`p-4 rounded-xl border border-white/5 transition-all duration-300 ${getOptionStyle(
                  idx
                )}`}
              >
                <p className="text-lg leading-relaxed">{opt}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Back */}
        <div className="absolute w-full h-full backface-hidden rotate-y-180 liquid-glass rounded-3xl p-8 flex flex-col shadow-2xl">
          <div className="mb-6 flex items-start justify-between">
            <div>
              <span className="text-xs font-mono tracking-widest uppercase text-white/50 mb-2 block">
                Answer
              </span>
              <h2 className="text-xl md:text-2xl font-medium text-white/90">
                {card.options[card.correct_index]}
              </h2>
            </div>
            {selectedOption !== null && (
              <div className="flex-shrink-0 ml-4">
                {selectedOption === card.correct_index ? (
                  <CheckCircle weight="fill" className="w-10 h-10 text-emerald-400" />
                ) : (
                  <XCircle weight="fill" className="w-10 h-10 text-red-400" />
                )}
              </div>
            )}
          </div>

          <div className="flex-1 bg-black/40 rounded-2xl p-6 border border-white/5 overflow-y-auto">
            <span className="text-xs font-mono tracking-widest uppercase text-white/40 mb-3 block">
              Explanation
            </span>
            <p className="text-lg leading-relaxed text-white/80">
              {card.explanation}
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between pt-4 border-t border-white/10" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={onPrev}
              disabled={!hasPrev}
              className="px-6 py-3 rounded-full border border-white/10 disabled:opacity-30 hover:bg-white/5 transition-colors font-medium text-sm tracking-wide"
            >
              Previous
            </button>
            <button
              onClick={onNext}
              disabled={!hasNext}
              className="px-6 py-3 rounded-full bg-white text-black disabled:opacity-30 disabled:bg-white/20 disabled:text-white hover:bg-white/90 transition-colors font-medium text-sm tracking-wide"
            >
              Next
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
