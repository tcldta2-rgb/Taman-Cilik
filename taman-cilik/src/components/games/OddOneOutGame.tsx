"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Volume2 } from "lucide-react";
import { OddOneOutRound } from "@/types/curriculum";
import { VisualTile } from "@/components/ui/VisualTile";
import { GameFeedbackBanner } from "@/components/games/GameFeedbackBanner";
import { useAudio } from "@/context/AudioContext";

interface OddOneOutGameProps {
  rounds: OddOneOutRound[];
  feedbackCorrect: string;
  feedbackIncorrect: string;
  hintText?: string;
  onAttempt: (isCorrect: boolean) => void;
  onComplete: () => void;
  onRoundChange?: (current: number, total: number) => void;
}

export function OddOneOutGame({
  rounds,
  feedbackCorrect,
  feedbackIncorrect,
  hintText,
  onAttempt,
  onComplete,
  onRoundChange,
}: OddOneOutGameProps) {
  const { speak, playSuccess, playTryAgain, playTap } = useAudio();
  const [roundIdx, setRoundIdx] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "correct" | "retry">("idle");
  const [locked, setLocked] = useState(false);

  const current = rounds[roundIdx];

  const handleSelect = (itemId: string) => {
    if (locked) return;
    playTap();
    setSelectedId(itemId);
    const isCorrect = itemId === current.correctId;
    onAttempt(isCorrect);

    if (isCorrect) {
      setStatus("correct");
      setLocked(true);
      playSuccess();
      speak(current.explanation || feedbackCorrect);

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
      }, 1500);
    } else {
      setStatus("retry");
      playTryAgain();
      speak(feedbackIncorrect);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="flex items-center gap-3 mb-6">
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

      <div
        className={`grid gap-4 w-full max-w-2xl ${
          current.items.length === 3
            ? "grid-cols-3"
            : "grid-cols-2 sm:grid-cols-4"
        }`}
      >
        {current.items.map((item) => {
          const isSelected = selectedId === item.id;
          const isCorrectChoice = status === "correct" && isSelected;
          const isRetryChoice = status === "retry" && isSelected;

          return (
            <motion.button
              key={item.id}
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={() => handleSelect(item.id)}
              className={`tactile-card min-h-[140px] p-4 flex flex-col items-center justify-center cursor-pointer ${
                isCorrectChoice
                  ? "bg-[#E8FAF0] border-[#4ECDC4]"
                  : isRetryChoice
                  ? "bg-[#FFF8E1] border-[#FFD166]"
                  : "bg-white border-[#DCE8F2] hover:border-[#9B72CF]"
              }`}
            >
              <VisualTile item={item} size={82} />
            </motion.button>
          );
        })}
      </div>

      <GameFeedbackBanner
        status={status}
        message={
          status === "correct"
            ? current.explanation || feedbackCorrect
            : feedbackIncorrect
        }
        hint={hintText || "Lihat mana gambar yang berbeda dari teman-temannya!"}
      />
    </div>
  );
}
