"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Volume2 } from "lucide-react";
import { ListenRound } from "@/types/curriculum";
import { VisualTile } from "@/components/ui/VisualTile";
import { GameFeedbackBanner } from "@/components/games/GameFeedbackBanner";
import { useAudio } from "@/context/AudioContext";

interface ListenChooseGameProps {
  rounds: ListenRound[];
  feedbackCorrect: string;
  feedbackIncorrect: string;
  hintText?: string;
  onAttempt: (isCorrect: boolean) => void;
  onComplete: () => void;
  onRoundChange?: (current: number, total: number) => void;
}

export function ListenChooseGame({
  rounds,
  feedbackCorrect,
  feedbackIncorrect,
  hintText,
  onAttempt,
  onComplete,
  onRoundChange,
}: ListenChooseGameProps) {
  const { speak, playSuccess, playTryAgain, playTap, playAnimalSound } = useAudio();
  const [roundIdx, setRoundIdx] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "correct" | "retry">("idle");
  const [locked, setLocked] = useState(false);

  const current = rounds[roundIdx];

  const triggerAudioCue = () => {
    if (current.soundEffect) {
      playAnimalSound(current.soundEffect);
    } else {
      speak(current.spokenText);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (current.soundEffect) {
        playAnimalSound(current.soundEffect);
      } else {
        speak(current.spokenText);
      }
    }, 350);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roundIdx]);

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
      <h2 className="text-2xl sm:text-3xl font-black text-[#2D3142] text-center mb-5">
        {current.question}
      </h2>

      {/* Big Listen Button */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.94 }}
        onClick={triggerAudioCue}
        className="tactile-card mb-7 bg-[#EDF7FF] border-[#5AA9E6] px-8 py-6 flex flex-col items-center gap-2 cursor-pointer"
      >
        <div className="w-20 h-20 rounded-full bg-[#5AA9E6] text-white flex items-center justify-center shadow-md">
          <Volume2 className="w-11 h-11" />
        </div>
        {current.displayLetter && (
          <span className="text-4xl font-black text-[#2D3142] mt-1">
            {current.displayLetter}
          </span>
        )}
        <span className="text-base sm:text-lg font-extrabold text-[#2D3142]">
          Ketuk untuk Mendengar Suara
        </span>
        <span className="text-sm font-bold text-[#5C6378]">
          &ldquo;{current.spokenText}&rdquo;
        </span>
      </motion.button>

      {/* Options */}
      <div
        className={`grid gap-4 w-full max-w-2xl ${
          current.options.length === 2
            ? "grid-cols-2"
            : current.options.length === 3
            ? "grid-cols-3"
            : "grid-cols-2 sm:grid-cols-4"
        }`}
      >
        {current.options.map((opt) => {
          const isSelected = selectedId === opt.id;
          const isCorrectChoice = status === "correct" && isSelected;
          const isRetryChoice = status === "retry" && isSelected;

          return (
            <motion.button
              key={opt.id}
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={() => handleSelect(opt.id)}
              className={`tactile-card min-h-[130px] p-4 flex flex-col items-center justify-center cursor-pointer ${
                isCorrectChoice
                  ? "bg-[#E8FAF0] border-[#4ECDC4]"
                  : isRetryChoice
                  ? "bg-[#FFF8E1] border-[#FFD166]"
                  : "bg-white border-[#DCE8F2] hover:border-[#5AA9E6]"
              }`}
            >
              <VisualTile item={opt} size={78} />
            </motion.button>
          );
        })}
      </div>

      <GameFeedbackBanner
        status={status}
        message={status === "correct" ? feedbackCorrect : feedbackIncorrect}
        hint={hintText || "Ketuk tombol speaker biru untuk mendengar lagi ya!"}
      />
    </div>
  );
}
