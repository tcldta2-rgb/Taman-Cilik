"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Volume2, Check } from "lucide-react";
import { PictureMatchConfig } from "@/types/curriculum";
import { VisualTile } from "@/components/ui/VisualTile";
import { GameFeedbackBanner } from "@/components/games/GameFeedbackBanner";
import { shuffleArray } from "@/components/games/gameUtils";
import { useAudio } from "@/context/AudioContext";

interface PictureMatchGameProps {
  config: PictureMatchConfig;
  feedbackCorrect: string;
  feedbackIncorrect: string;
  hintText?: string;
  onAttempt: (isCorrect: boolean) => void;
  onComplete: () => void;
}

export function PictureMatchGame({
  config,
  feedbackCorrect,
  feedbackIncorrect,
  hintText,
  onAttempt,
  onComplete,
}: PictureMatchGameProps) {
  const { speak, playSuccess, playTryAgain, playTap } = useAudio();
  const [selectedLeftPairId, setSelectedLeftPairId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "correct" | "retry">("idle");

  const shuffledRight = useMemo(
    () => shuffleArray(config.pairs),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [config.question, config.pairs.length]
  );

  const handleLeftTap = (pairId: string) => {
    if (matchedIds.includes(pairId)) return;
    playTap();
    setSelectedLeftPairId(pairId);
    setStatus("idle");
  };

  const handleRightTap = (pairId: string) => {
    if (matchedIds.includes(pairId)) return;
    if (!selectedLeftPairId) {
      playTap();
      speak("Pilih kartu sebelah kiri dulu ya!");
      return;
    }

    const isMatch = selectedLeftPairId === pairId;
    onAttempt(isMatch);

    if (isMatch) {
      const nextMatched = [...matchedIds, pairId];
      setMatchedIds(nextMatched);
      setSelectedLeftPairId(null);
      playSuccess();

      if (nextMatched.length >= config.pairs.length) {
        setStatus("correct");
        speak(feedbackCorrect);
        setTimeout(() => onComplete(), 1350);
      } else {
        setStatus("correct");
        speak("Pasangan yang pas!");
      }
    } else {
      setStatus("retry");
      playTryAgain();
      speak(feedbackIncorrect);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="flex items-center gap-3 mb-3">
        <button
          type="button"
          onClick={() => speak(config.question)}
          className="tactile-btn bg-[#5AA9E6] text-white p-3 cursor-pointer shrink-0"
          aria-label="Dengarkan instruksi"
        >
          <Volume2 className="w-6 h-6" />
        </button>
        <h2 className="text-2xl sm:text-3xl font-black text-[#2D3142] text-center">
          {config.question}
        </h2>
      </div>

      <p className="text-sm sm:text-base font-bold text-[#5C6378] mb-5">
        Ketuk satu gambar di kiri, lalu ketuk pasangannya di kanan!
      </p>

      <div className="grid grid-cols-2 gap-5 sm:gap-8 w-full max-w-2xl">
        {/* Left column */}
        <div className="flex flex-col gap-3">
          {config.pairs.map((pair) => {
            const isMatched = matchedIds.includes(pair.id);
            const isSelected = selectedLeftPairId === pair.id;
            return (
              <motion.button
                key={`left-${pair.id}`}
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={() => handleLeftTap(pair.id)}
                className={`tactile-card p-3 sm:p-4 flex items-center justify-center relative cursor-pointer min-h-[104px] ${
                  isMatched
                    ? "bg-[#E8FAF0] border-[#4ECDC4] opacity-80"
                    : isSelected
                    ? "bg-[#EDF7FF] border-[#5AA9E6] ring-4 ring-[#5AA9E6]/30"
                    : "bg-white border-[#DCE8F2]"
                }`}
              >
                <VisualTile item={pair.left} size={68} />
                {isMatched && (
                  <span className="absolute top-2 right-2 bg-[#4ECDC4] text-white rounded-full p-1">
                    <Check className="w-4 h-4" />
                  </span>
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-3">
          {shuffledRight.map((pair) => {
            const isMatched = matchedIds.includes(pair.id);
            return (
              <motion.button
                key={`right-${pair.id}`}
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={() => handleRightTap(pair.id)}
                className={`tactile-card p-3 sm:p-4 flex items-center justify-center relative cursor-pointer min-h-[104px] ${
                  isMatched
                    ? "bg-[#E8FAF0] border-[#4ECDC4] opacity-80"
                    : "bg-white border-[#DCE8F2] hover:border-[#FFD166]"
                }`}
              >
                <VisualTile item={pair.right} size={68} />
                {isMatched && (
                  <span className="absolute top-2 right-2 bg-[#4ECDC4] text-white rounded-full p-1">
                    <Check className="w-4 h-4" />
                  </span>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      <GameFeedbackBanner
        status={status}
        message={
          status === "correct"
            ? matchedIds.length >= config.pairs.length
              ? feedbackCorrect
              : "Pintar! Ayo cari pasangan lainnya!"
            : feedbackIncorrect
        }
        hint={hintText}
      />
    </div>
  );
}
