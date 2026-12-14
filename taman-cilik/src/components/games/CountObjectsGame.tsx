"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Volume2 } from "lucide-react";
import { CountRound } from "@/types/curriculum";
import { Illustration } from "@/components/illustrations/Illustration";
import { GameFeedbackBanner } from "@/components/games/GameFeedbackBanner";
import { NUMBER_WORDS_ID } from "@/components/games/gameUtils";
import { useAudio } from "@/context/AudioContext";

interface CountObjectsGameProps {
  rounds: CountRound[];
  feedbackCorrect: string;
  feedbackIncorrect: string;
  hintText?: string;
  onAttempt: (isCorrect: boolean) => void;
  onComplete: () => void;
  onRoundChange?: (current: number, total: number) => void;
}

export function CountObjectsGame({
  rounds,
  feedbackCorrect,
  feedbackIncorrect,
  hintText,
  onAttempt,
  onComplete,
  onRoundChange,
}: CountObjectsGameProps) {
  const { speak, playSuccess, playTryAgain, playTap } = useAudio();
  const [roundIdx, setRoundIdx] = useState(0);
  const [tappedIndices, setTappedIndices] = useState<number[]>([]);
  const [selectedNum, setSelectedNum] = useState<number | null>(null);
  const [status, setStatus] = useState<"idle" | "correct" | "retry">("idle");
  const [locked, setLocked] = useState(false);

  const current = rounds[roundIdx];

  const handleTapObject = (index: number) => {
    if (locked) return;
    playTap();
    if (tappedIndices.includes(index)) {
      const orderNum = tappedIndices.indexOf(index) + 1;
      speak(NUMBER_WORDS_ID[orderNum] || String(orderNum));
      return;
    }
    const nextTapped = [...tappedIndices, index];
    setTappedIndices(nextTapped);
    const countSoFar = nextTapped.length;
    speak(NUMBER_WORDS_ID[countSoFar] || String(countSoFar));
  };

  const handlePickNumber = (num: number) => {
    if (locked) return;
    setSelectedNum(num);
    const isCorrect = num === current.count;
    onAttempt(isCorrect);

    if (isCorrect) {
      setStatus("correct");
      setLocked(true);
      playSuccess();
      speak(`Hebat! Ada ${NUMBER_WORDS_ID[current.count] || current.count}!`);

      setTimeout(() => {
        if (roundIdx + 1 < rounds.length) {
          const next = roundIdx + 1;
          setRoundIdx(next);
          setTappedIndices([]);
          setSelectedNum(null);
          setStatus("idle");
          setLocked(false);
          onRoundChange?.(next + 1, rounds.length);
          speak(rounds[next].question);
        } else {
          onComplete();
        }
      }, 1350);
    } else {
      setStatus("retry");
      playTryAgain();
      speak(feedbackIncorrect);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="flex items-center gap-3 mb-4">
        <button
          type="button"
          onClick={() => speak(current.question)}
          className="tactile-btn bg-[#5AA9E6] text-white p-3 cursor-pointer shrink-0"
          aria-label="Dengarkan pertanyaan"
        >
          <Volume2 className="w-6 h-6" />
        </button>
        <h2 className="text-2xl sm:text-3xl font-black text-[#2D3142] text-center">
          {current.question}
        </h2>
      </div>

      <p className="text-sm sm:text-base font-bold text-[#5C6378] mb-3">
        Ketuk gambar satu per satu untuk menghitung! ({tappedIndices.length}/{current.count})
      </p>

      {/* Interactive Tappable Objects */}
      <div
        className={`w-full max-w-2xl rounded-3xl border-3 p-5 sm:p-6 mb-6 flex flex-wrap items-center justify-center gap-4 ${
          current.layout === "pond"
            ? "bg-[#E2F4FF] border-[#9FD3FA]"
            : "bg-white border-[#E2EEF8]"
        }`}
      >
        {Array.from({ length: current.count }).map((_, idx) => {
          const tapOrder = tappedIndices.indexOf(idx);
          const isCounted = tapOrder !== -1;

          return (
            <motion.button
              key={idx}
              type="button"
              whileTap={{ scale: 0.85 }}
              animate={isCounted ? { y: [0, -8, 0] } : {}}
              onClick={() => handleTapObject(idx)}
              className={`relative p-2.5 rounded-2xl border-2 transition-colors cursor-pointer ${
                isCounted
                  ? "bg-[#FFF8E1] border-[#FFD166]"
                  : "bg-transparent border-transparent hover:bg-slate-50"
              }`}
            >
              <Illustration
                id={current.illustration}
                size={current.count > 6 ? 68 : 82}
                color={current.color}
              />
              {isCounted && (
                <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-[#FF7B6B] text-white font-black text-base flex items-center justify-center shadow">
                  {tapOrder + 1}
                </span>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Number Choices */}
      <div className="grid grid-cols-3 gap-4 w-full max-w-lg">
        {current.options.map((num) => {
          const isSelected = selectedNum === num;
          const isCorrectChoice = status === "correct" && isSelected;
          const isRetryChoice = status === "retry" && isSelected;

          return (
            <motion.button
              key={num}
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => handlePickNumber(num)}
              className={`tactile-card py-5 px-4 flex flex-col items-center justify-center cursor-pointer ${
                isCorrectChoice
                  ? "bg-[#E8FAF0] border-[#4ECDC4]"
                  : isRetryChoice
                  ? "bg-[#FFF8E1] border-[#FFD166]"
                  : "bg-white border-[#DCE8F2] hover:border-[#FF7B6B]"
              }`}
            >
              <span className="text-4xl sm:text-5xl font-black text-[#2D3142]">
                {num}
              </span>
              <span className="text-sm font-bold text-[#5C6378] mt-1">
                {NUMBER_WORDS_ID[num]}
              </span>
            </motion.button>
          );
        })}
      </div>

      <GameFeedbackBanner
        status={status}
        message={status === "correct" ? feedbackCorrect : feedbackIncorrect}
        hint={hintText || "Ketuk setiap gambar untuk menghitung bersama!"}
      />
    </div>
  );
}
