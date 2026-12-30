"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Volume2, CheckCircle2 } from "lucide-react";
import { DragDropConfig } from "@/types/curriculum";
import { Illustration } from "@/components/illustrations/Illustration";
import { GameFeedbackBanner } from "@/components/games/GameFeedbackBanner";
import { useAudio } from "@/context/AudioContext";

interface DragDropGameProps {
  config: DragDropConfig;
  feedbackCorrect: string;
  feedbackIncorrect: string;
  hintText?: string;
  onAttempt: (isCorrect: boolean) => void;
  onComplete: () => void;
}

export function DragDropGame({
  config,
  feedbackCorrect,
  feedbackIncorrect,
  hintText,
  onAttempt,
  onComplete,
}: DragDropGameProps) {
  const { speak, playSuccess, playTryAgain, playTap } = useAudio();
  const [placedIds, setPlacedIds] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "correct" | "retry">("idle");
  const [completed, setCompleted] = useState(false);
  const dropZoneRef = useRef<HTMLDivElement | null>(null);

  const handlePlaceItem = (itemId: string) => {
    if (completed || placedIds.includes(itemId)) return;
    const item = config.items.find((i) => i.id === itemId);
    if (!item) return;

    playTap();
    if (!item.isCorrect) {
      onAttempt(false);
      setStatus("retry");
      playTryAgain();
      speak(feedbackIncorrect);
      return;
    }

    const nextPlaced = [...placedIds, itemId];
    setPlacedIds(nextPlaced);
    onAttempt(true);

    if (nextPlaced.length >= config.requiredCount) {
      setStatus("correct");
      setCompleted(true);
      playSuccess();
      speak(feedbackCorrect);
      setTimeout(() => onComplete(), 1400);
    } else {
      playSuccess();
      speak(`${nextPlaced.length}!`);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="flex items-center gap-3 mb-2">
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
        Seret atau ketuk benda untuk dimasukkan ({placedIds.length}/{config.requiredCount})
      </p>

      {/* Drop Target */}
      <div
        ref={dropZoneRef}
        className={`w-full max-w-md rounded-3xl border-4 border-dashed p-5 mb-6 flex flex-col items-center justify-center transition-colors ${
          completed
            ? "bg-[#E8FAF0] border-[#4ECDC4]"
            : "bg-[#FFF8EC] border-[#FFB5A9]"
        }`}
      >
        <Illustration id={config.targetIllustration} size={120} />
        <p className="mt-2 text-lg font-extrabold text-[#2D3142]">
          {config.targetLabel}
        </p>

        {/* Placed preview */}
        {placedIds.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
            {placedIds.map((pid) => {
              const item = config.items.find((i) => i.id === pid);
              if (!item) return null;
              return (
                <motion.div
                  key={pid}
                  initial={{ scale: 0.5 }}
                  animate={{ scale: 1 }}
                  className="bg-white rounded-2xl p-1.5 border-2 border-[#4ECDC4] shadow-sm flex items-center gap-1"
                >
                  <Illustration id={item.illustration} size={42} color={item.color} />
                  <CheckCircle2 className="w-4 h-4 text-[#2FB7AE]" />
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Draggable / Tappable Items */}
      <div className="flex flex-wrap items-center justify-center gap-4 max-w-2xl">
        {config.items.map((item) => {
          const isPlaced = placedIds.includes(item.id);
          if (isPlaced) return null;

          return (
            <motion.button
              key={item.id}
              type="button"
              drag={!completed}
              dragSnapToOrigin
              onDragEnd={(_, info) => {
                if (!dropZoneRef.current) return;
                const rect = dropZoneRef.current.getBoundingClientRect();
                const { x, y } = info.point;
                if (
                  x >= rect.left - 30 &&
                  x <= rect.right + 30 &&
                  y >= rect.top - 30 &&
                  y <= rect.bottom + 30
                ) {
                  handlePlaceItem(item.id);
                }
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => handlePlaceItem(item.id)}
              className="tactile-card bg-white border-[#DCE8F2] hover:border-[#4ECDC4] p-4 min-w-[116px] flex flex-col items-center cursor-grab active:cursor-grabbing touch-none"
            >
              <Illustration id={item.illustration} size={74} color={item.color} />
              <span className="mt-1.5 text-base font-extrabold text-[#2D3142]">
                {item.label}
              </span>
            </motion.button>
          );
        })}
      </div>

      <GameFeedbackBanner
        status={status}
        message={status === "correct" ? feedbackCorrect : feedbackIncorrect}
        hint={hintText || "Ketuk gambar yang sesuai untuk memasukkannya!"}
      />
    </div>
  );
}
