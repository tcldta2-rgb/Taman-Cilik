"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Volume2 } from "lucide-react";
import { ShadowRound } from "@/types/curriculum";
import { Illustration } from "@/components/illustrations/Illustration";
import { GameFeedbackBanner } from "@/components/games/GameFeedbackBanner";
import { useAudio } from "@/context/AudioContext";

interface ShadowMatchGameProps {
  rounds: ShadowRound[];
  feedbackCorrect: string;
  feedbackIncorrect: string;
  hintText?: string;
  onAttempt: (isCorrect: boolean) => void;
  onComplete: () => void;
  onRoundChange?: (current: number, total: number) => void;
}

export function ShadowMatchGame({
  rounds,
  feedbackCorrect,
  feedbackIncorrect,
  hintText,
  onAttempt,
  onComplete,
  onRoundChange,
}: ShadowMatchGameProps) {
  const { speak, playSuccess, playTryAgain, playTap } = useAudio();
  const [roundIdx, setRoundIdx] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "correct" | "retry">("idle");
  const [locked, setLocked] = useState(false);

  const current = rounds[roundIdx];

  const handleSelect = (optionId: string) => {
    if (locked) return;
    playTap();
    setSelectedId(optionId);
    const isCorrect = optionId === current.correctId;
    onAttempt(isCorrect);

    if (isCorrect) {
      setStatus("correct");
      setLocked(true);
      playSuccess();
      speak(feedbackCorrect);

      setTimeout(() => {
        if (roundIdx + 1 < rounds.length) {
          const next = roundIdx + 1;
          setRoundIdx(next);
          setSelectedId(null);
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
      <div className="flex items-center gap-3 mb-5">
        <button
          type="button"
          onClick={() => speak(current.question)}
          className="tactile-btn bg-[#9B72CF] text-white p-3 cursor-pointer shrink-0"
          aria-label="Dengarkan pertanyaan"
        >
          <Volume2 className="w-6 h-6" />
        </button>
        <h2 className="text-2xl sm:text-3xl font-black text-[#2D3142] text-center">
          {current.question}
        </h2>
      </div>

      {/* Target Illustration */}
      <div className="mb-6 rounded-3xl bg-white border-3 border-[#E8D9FF] p-6 flex flex-col items-center shadow-sm">
        <Illustration id={current.targetIllustration} size={130} />
        <span className="mt-2 text-xl font-black text-[#2D3142]">
          {current.targetLabel}
        </span>
      </div>

      {/* Shadow Options */}
      <div className="grid grid-cols-3 gap-4 w-full max-w-xl">
        {current.options.map((opt) => {
          const isSelected = selectedId === opt.id;
          const isRevealed = status === "correct" && isSelected;
          const isRetry = status === "retry" && isSelected;

          return (
            <motion.button
              key={opt.id}
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={() => handleSelect(opt.id)}
              className={`tactile-card p-4 min-h-[130px] flex flex-col items-center justify-center cursor-pointer ${
                isRevealed
                  ? "bg-[#E8FAF0] border-[#4ECDC4]"
                  : isRetry
                  ? "bg-[#FFF8E1] border-[#FFD166]"
                  : "bg-[#F7F3FF] border-[#D8C5F7] hover:border-[#9B72CF]"
              }`}
            >
              <Illustration
                id={opt.illustration}
                size={88}
                silhouette={!isRevealed}
              />
            </motion.button>
          );
        })}
      </div>

      <GameFeedbackBanner
        status={status}
        message={status === "correct" ? feedbackCorrect : feedbackIncorrect}
        hint={hintText || "Perhatikan bentuk telinga dan tubuh bayangannya!"}
      />
    </div>
  );
}
