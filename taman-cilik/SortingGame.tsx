"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Volume2, CheckCircle2 } from "lucide-react";
import { SortingConfig } from "@/types/curriculum";
import { Illustration } from "@/components/illustrations/Illustration";
import { GameFeedbackBanner } from "@/components/games/GameFeedbackBanner";
import { useAudio } from "@/context/AudioContext";

interface SortingGameProps {
  config: SortingConfig;
  feedbackCorrect: string;
  feedbackIncorrect: string;
  hintText?: string;
  onAttempt: (isCorrect: boolean) => void;
  onComplete: () => void;
}

export function SortingGame({
  config,
  feedbackCorrect,
  feedbackIncorrect,
  hintText,
  onAttempt,
  onComplete,
}: SortingGameProps) {
  const { speak, playSuccess, playTryAgain, playTap } = useAudio();
  const [selectedItemId, setSelectedItemId] = useState<string | null>(
    config.items[0]?.id ?? null
  );
  const [sortedIds, setSortedIds] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "correct" | "retry">("idle");

  const remainingItems = config.items.filter((i) => !sortedIds[i.id]);
  const activeItem =
    remainingItems.find((i) => i.id === selectedItemId) ?? remainingItems[0] ?? null;

  const handleDropIntoBin = (binId: string) => {
    if (!activeItem) return;
    playTap();
    const isCorrect = activeItem.correctBinId === binId;
    onAttempt(isCorrect);

    if (isCorrect) {
      const nextSorted = { ...sortedIds, [activeItem.id]: binId };
      setSortedIds(nextSorted);
      const nextRemaining = config.items.filter((i) => !nextSorted[i.id]);
      setSelectedItemId(nextRemaining[0]?.id ?? null);
      playSuccess();

      if (nextRemaining.length === 0) {
        setStatus("correct");
        speak(feedbackCorrect);
        setTimeout(() => onComplete(), 1400);
      } else {
        setStatus("correct");
        speak("Benar!");
      }
    } else {
      setStatus("retry");
      playTryAgain();
      speak(feedbackIncorrect);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="flex items-center gap-3 mb-2">
        <button
          type="button"
          onClick={() => speak(config.question)}
          className="tactile-btn bg-[#4ECDC4] text-white p-3 cursor-pointer shrink-0"
          aria-label="Dengarkan instruksi"
        >
          <Volume2 className="w-6 h-6" />
        </button>
        <h2 className="text-2xl sm:text-3xl font-black text-[#2D3142] text-center">
          {config.question}
        </h2>
      </div>

      <p className="text-sm sm:text-base font-bold text-[#5C6378] mb-5">
        Pilih benda, lalu ketuk keranjang yang sesuai! ({Object.keys(sortedIds).length}/
        {config.items.length})
      </p>

      {/* Items to Sort */}
      {remainingItems.length > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-3 mb-7">
          {remainingItems.map((item) => {
            const isSelected = activeItem?.id === item.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={() => {
                  playTap();
                  setSelectedItemId(item.id);
                }}
                className={`tactile-card p-3.5 min-w-[104px] flex flex-col items-center cursor-pointer ${
                  isSelected
                    ? "bg-[#FFF8E1] border-[#FF7B6B] ring-4 ring-[#FF7B6B]/25 scale-105"
                    : "bg-white border-[#DCE8F2]"
                }`}
              >
                <Illustration
                  id={item.illustration}
                  size={68}
                  color={item.color}
                  scale={item.scale ?? 1}
                />
                <span className="mt-1 text-sm sm:text-base font-extrabold text-[#2D3142]">
                  {item.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      )}

      {/* Sorting Bins */}
      <div className="grid grid-cols-2 gap-5 w-full max-w-2xl">
        {config.bins.map((bin) => {
          const itemsInBin = config.items.filter((i) => sortedIds[i.id] === bin.id);
          return (
            <motion.button
              key={bin.id}
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => handleDropIntoBin(bin.id)}
              className="tactile-card p-5 min-h-[160px] flex flex-col items-center justify-between cursor-pointer bg-white"
              style={{
                borderColor: bin.color,
                backgroundColor: `${bin.color}14`,
              }}
            >
              <div className="flex flex-col items-center">
                {bin.illustration && (
                  <Illustration id={bin.illustration} size={56} />
                )}
                <span className="mt-1 text-xl font-black text-[#2D3142]">
                  {bin.label}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-1.5 mt-3">
                {itemsInBin.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-xl p-1 border border-[#4ECDC4] flex items-center gap-1"
                  >
                    <Illustration
                      id={item.illustration}
                      size={32}
                      color={item.color}
                    />
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#2FB7AE]" />
                  </div>
                ))}
              </div>
            </motion.button>
          );
        })}
      </div>

      <GameFeedbackBanner
        status={status}
        message={
          status === "correct"
            ? remainingItems.length === 0
              ? feedbackCorrect
              : "Pintar! Ayo kelompokkan sisanya!"
            : feedbackIncorrect
        }
        hint={hintText}
      />
    </div>
  );
}
