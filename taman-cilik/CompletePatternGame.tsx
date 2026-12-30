"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Volume2, HelpCircle } from "lucide-react";
import { PatternRound, PatternTile } from "@/types/curriculum";
import { Illustration } from "@/components/illustrations/Illustration";
import { GameFeedbackBanner } from "@/components/games/GameFeedbackBanner";
import { useAudio } from "@/context/AudioContext";

interface CompletePatternGameProps {
  rounds: PatternRound[];
  feedbackCorrect: string;
  feedbackIncorrect: string;
  hintText?: string;
  onAttempt: (isCorrect: boolean) => void;
  onComplete: () => void;
  onRoundChange?: (current: number, total: number) => void;
}

function PatternSwatch({ tile, size = 56 }: { tile: PatternTile; size?: number }) {
  if (tile.illustration) {
    return <Illustration id={tile.illustration} size={size} color={tile.color} />;
  }
  return (
    <div
      className="rounded-full border-3 border-white shadow-sm"
      style={{
        width: size,
        height: size,
        backgroundColor: tile.color || "#FF7B6B",
      }}
    />
  );
}

export function CompletePatternGame({
  rounds,
  feedbackCorrect,
  feedbackIncorrect,
  hintText,
  onAttempt,
  onComplete,
  onRoundChange,
}: CompletePatternGameProps) {
  const { speak, playSuccess, playTryAgain, playTap } = useAudio();
  const [roundIdx, setRoundIdx] = useState(0);
  const [filledTile, setFilledTile] = useState<PatternTile | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "correct" | "retry">("idle");
  const [locked, setLocked] = useState(false);

  const current = rounds[roundIdx];

  const handleSelect = (opt: PatternTile) => {
    if (locked) return;
    playTap();
    setSelectedId(opt.id);
    const isCorrect = opt.id === current.correctId;
    onAttempt(isCorrect);

    if (isCorrect) {
      setFilledTile(opt);
      setStatus("correct");
      setLocked(true);
      playSuccess();
      speak(feedbackCorrect);

      setTimeout(() => {
        if (roundIdx + 1 < rounds.length) {
          const next = roundIdx + 1;
          setRoundIdx(next);
          setFilledTile(null);
          setSelectedId(null);
          setStatus("idle");
          setLocked(false);
          onRoundChange?.(next + 1, rounds.length);
          speak(rounds[next].question);
        } else {
          onComplete();
        }
      }, 1400);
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
          className="tactile-btn bg-[#EC6A9F] text-white p-3 cursor-pointer shrink-0"
          aria-label="Dengarkan pertanyaan"
        >
          <Volume2 className="w-6 h-6" />
        </button>
        <h2 className="text-2xl sm:text-3xl font-black text-[#2D3142] text-center">
          {current.question}
        </h2>
      </div>

      {/* Sequence Strip */}
      <div className="w-full max-w-2xl rounded-3xl bg-white border-3 border-[#F9ABC9] p-4 sm:p-6 mb-7 flex flex-wrap items-center justify-center gap-3 shadow-sm">
        {current.sequence.map((tile, idx) =>
          tile ? (
            <div
              key={idx}
              className="flex flex-col items-center gap-1 rounded-2xl bg-[#FFF6FA] p-2.5 border-2 border-[#FFDCEB]"
            >
              <PatternSwatch tile={tile} size={58} />
              <span className="text-xs font-extrabold text-[#5C6378]">
                {tile.label}
              </span>
            </div>
          ) : (
            <div
              key={idx}
              className={`flex flex-col items-center justify-center rounded-2xl p-2.5 min-w-[78px] min-h-[82px] border-3 border-dashed ${
                filledTile
                  ? "bg-[#E8FAF0] border-[#4ECDC4]"
                  : "bg-[#FFF8E1] border-[#FFD166]"
              }`}
            >
              {filledTile ? (
                <>
                  <PatternSwatch tile={filledTile} size={58} />
                  <span className="text-xs font-extrabold text-[#1B4332] mt-1">
                    {filledTile.label}
                  </span>
                </>
              ) : (
                <HelpCircle className="w-10 h-10 text-[#F4A261] animate-pulse" />
              )}
            </div>
          )
        )}
      </div>

      {/* Options */}
      <div className="grid grid-cols-3 gap-4 w-full max-w-lg">
        {current.options.map((opt) => {
          const isSelected = selectedId === opt.id;
          const isCorrectChoice = status === "correct" && isSelected;
          const isRetryChoice = status === "retry" && isSelected;

          return (
            <motion.button
              key={opt.id}
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={() => handleSelect(opt)}
              className={`tactile-card p-4 flex flex-col items-center justify-center gap-2 cursor-pointer ${
                isCorrectChoice
                  ? "bg-[#E8FAF0] border-[#4ECDC4]"
                  : isRetryChoice
                  ? "bg-[#FFF8E1] border-[#FFD166]"
                  : "bg-white border-[#DCE8F2] hover:border-[#EC6A9F]"
              }`}
            >
              <PatternSwatch tile={opt} size={64} />
              <span className="text-base font-extrabold text-[#2D3142]">
                {opt.label}
              </span>
            </motion.button>
          );
        })}
      </div>

      <GameFeedbackBanner
        status={status}
        message={status === "correct" ? feedbackCorrect : feedbackIncorrect}
        hint={hintText || "Ucapkan polanya pelan-pelan dari kiri ke kanan!"}
      />
    </div>
  );
}
