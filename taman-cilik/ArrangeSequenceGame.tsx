"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Volume2, RotateCcw } from "lucide-react";
import { SequenceConfig, VisualOption } from "@/types/curriculum";
import { VisualTile } from "@/components/ui/VisualTile";
import { GameFeedbackBanner } from "@/components/games/GameFeedbackBanner";
import { shuffleArray } from "@/components/games/gameUtils";
import { useAudio } from "@/context/AudioContext";

interface ArrangeSequenceGameProps {
  config: SequenceConfig;
  feedbackCorrect: string;
  feedbackIncorrect: string;
  hintText?: string;
  onAttempt: (isCorrect: boolean) => void;
  onComplete: () => void;
}

export function ArrangeSequenceGame({
  config,
  feedbackCorrect,
  feedbackIncorrect,
  hintText,
  onAttempt,
  onComplete,
}: ArrangeSequenceGameProps) {
  const { speak, playSuccess, playTryAgain, playTap } = useAudio();
  const shuffledPool = useMemo(() => {
    const shuffled = shuffleArray(config.correctOrder);
    // Avoid starting already 100% solved if possible
    if (
      shuffled.length > 1 &&
      shuffled.every((it, idx) => it.id === config.correctOrder[idx].id)
    ) {
      return [...shuffled.slice(1), shuffled[0]];
    }
    return shuffled;
  }, [config.correctOrder]);

  const [placed, setPlaced] = useState<VisualOption[]>([]);
  const [status, setStatus] = useState<"idle" | "correct" | "retry">("idle");
  const [completed, setCompleted] = useState(false);

  const handlePickItem = (item: VisualOption) => {
    if (completed) return;
    if (placed.some((p) => p.id === item.id)) return;
    playTap();

    const nextIndex = placed.length;
    const expected = config.correctOrder[nextIndex];
    const isStepCorrect = item.id === expected.id;
    onAttempt(isStepCorrect);

    if (isStepCorrect) {
      const nextPlaced = [...placed, item];
      setPlaced(nextPlaced);
      setStatus("idle");

      if (nextPlaced.length >= config.correctOrder.length) {
        setStatus("correct");
        setCompleted(true);
        playSuccess();
        speak(feedbackCorrect);
        setTimeout(() => onComplete(), 1400);
      } else {
        playSuccess();
        speak(`${item.label}!`);
      }
    } else {
      setStatus("retry");
      playTryAgain();
      speak(feedbackIncorrect);
    }
  };

  const handleResetOrder = () => {
    if (completed) return;
    playTap();
    setPlaced([]);
    setStatus("idle");
  };

  return (
    <div className="flex flex-col items-center">
      <div className="flex items-center gap-3 mb-2">
        <button
          type="button"
          onClick={() => speak(config.question)}
          className="tactile-btn bg-[#EC6A9F] text-white p-3 cursor-pointer shrink-0"
          aria-label="Dengarkan pertanyaan"
        >
          <Volume2 className="w-6 h-6" />
        </button>
        <h2 className="text-2xl sm:text-3xl font-black text-[#2D3142] text-center">
          {config.question}
        </h2>
      </div>

      <p className="text-sm sm:text-base font-bold text-[#5C6378] mb-5">
        Ketuk gambar sesuai urutan dari kotak nomor 1!
      </p>

      {/* Numbered Slots */}
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 w-full max-w-2xl mb-6">
        {config.correctOrder.map((_, idx) => {
          const item = placed[idx];
          return (
            <div
              key={idx}
              className={`rounded-3xl border-3 min-h-[120px] p-3 flex flex-col items-center justify-center relative ${
                item
                  ? "bg-[#E8FAF0] border-[#4ECDC4]"
                  : idx === placed.length
                  ? "bg-[#FFF8E1] border-dashed border-[#FFD166]"
                  : "bg-white/60 border-dashed border-slate-300"
              }`}
            >
              <span className="absolute top-2 left-2.5 w-7 h-7 rounded-full bg-[#2D3142] text-white text-sm font-black flex items-center justify-center">
                {idx + 1}
              </span>
              {item ? (
                <motion.div initial={{ scale: 0.7 }} animate={{ scale: 1 }}>
                  <VisualTile item={item} size={60} />
                </motion.div>
              ) : (
                <span className="text-sm font-bold text-slate-400 mt-4">
                  Urutan {idx + 1}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Pool */}
      <div className="flex flex-wrap items-center justify-center gap-4 max-w-2xl">
        {shuffledPool.map((item) => {
          const isUsed = placed.some((p) => p.id === item.id);
          if (isUsed) return null;

          return (
            <motion.button
              key={item.id}
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => handlePickItem(item)}
              className="tactile-card bg-white border-[#DCE8F2] hover:border-[#EC6A9F] p-4 min-w-[116px] flex flex-col items-center cursor-pointer"
            >
              <VisualTile item={item} size={68} />
            </motion.button>
          );
        })}
      </div>

      {placed.length > 0 && !completed && (
        <button
          type="button"
          onClick={handleResetOrder}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#5C6378] hover:text-[#2D3142] cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" /> Ulangi urutan
        </button>
      )}

      <GameFeedbackBanner
        status={status}
        message={status === "correct" ? feedbackCorrect : feedbackIncorrect}
        hint={hintText || "Cari mana yang paling awal dulu ya!"}
      />
    </div>
  );
}
