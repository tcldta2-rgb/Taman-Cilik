"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Volume2 } from "lucide-react";
import { SimplePuzzleConfig } from "@/types/curriculum";
import { Illustration } from "@/components/illustrations/Illustration";
import { GameFeedbackBanner } from "@/components/games/GameFeedbackBanner";
import { shuffleArray } from "@/components/games/gameUtils";
import { useAudio } from "@/context/AudioContext";

interface SimplePuzzleGameProps {
  config: SimplePuzzleConfig;
  feedbackCorrect: string;
  feedbackIncorrect: string;
  hintText?: string;
  onAttempt: (isCorrect: boolean) => void;
  onComplete: () => void;
}

interface PieceDef {
  slotIndex: number;
  label: string;
  cropClass: string;
  clipStyle: React.CSSProperties;
}

function getPuzzlePieces(gridType: "2x2" | "3x1"): PieceDef[] {
  if (gridType === "3x1") {
    return [
      {
        slotIndex: 0,
        label: "Kiri",
        cropClass: "w-[180px] h-[150px]",
        clipStyle: { transform: "translate(0%, 0%)" },
      },
      {
        slotIndex: 1,
        label: "Tengah",
        cropClass: "w-[180px] h-[150px]",
        clipStyle: { transform: "translate(-33.33%, 0%)" },
      },
      {
        slotIndex: 2,
        label: "Kanan",
        cropClass: "w-[180px] h-[150px]",
        clipStyle: { transform: "translate(-66.66%, 0%)" },
      },
    ];
  }

  return [
    {
      slotIndex: 0,
      label: "Kiri Atas",
      cropClass: "w-[180px] h-[180px]",
      clipStyle: { transform: "translate(0%, 0%)" },
    },
    {
      slotIndex: 1,
      label: "Kanan Atas",
      cropClass: "w-[180px] h-[180px]",
      clipStyle: { transform: "translate(-50%, 0%)" },
    },
    {
      slotIndex: 2,
      label: "Kiri Bawah",
      cropClass: "w-[180px] h-[180px]",
      clipStyle: { transform: "translate(0%, -50%)" },
    },
    {
      slotIndex: 3,
      label: "Kanan Bawah",
      cropClass: "w-[180px] h-[180px]",
      clipStyle: { transform: "translate(-50%, -50%)" },
    },
  ];
}

export function SimplePuzzleGame({
  config,
  feedbackCorrect,
  feedbackIncorrect,
  hintText,
  onAttempt,
  onComplete,
}: SimplePuzzleGameProps) {
  const { speak, playSuccess, playTryAgain, playTap } = useAudio();
  const pieces = useMemo(() => getPuzzlePieces(config.gridType), [config.gridType]);
  const shuffledPieces = useMemo(() => shuffleArray(pieces), [pieces]);

  const [selectedPieceSlot, setSelectedPieceSlot] = useState<number | null>(null);
  const [placedSlots, setPlacedSlots] = useState<number[]>([]);
  const [status, setStatus] = useState<"idle" | "correct" | "retry">("idle");

  const handleSelectPiece = (slotIndex: number) => {
    if (placedSlots.includes(slotIndex)) return;
    playTap();
    setSelectedPieceSlot(slotIndex);
    setStatus("idle");
  };

  const handlePlaceSlot = (targetSlot: number) => {
    if (placedSlots.includes(targetSlot)) return;

    // If child didn't tap a piece yet, prompt gently
    if (selectedPieceSlot === null) {
      speak("Pilih salah satu potongan gambar di bawah dulu ya!");
      return;
    }

    const isMatch = selectedPieceSlot === targetSlot;
    onAttempt(isMatch);

    if (isMatch) {
      const nextPlaced = [...placedSlots, targetSlot];
      setPlacedSlots(nextPlaced);
      setSelectedPieceSlot(null);
      playSuccess();

      if (nextPlaced.length >= pieces.length) {
        setStatus("correct");
        speak(feedbackCorrect);
        setTimeout(() => onComplete(), 1450);
      } else {
        setStatus("correct");
        speak("Pas sekali!");
      }
    } else {
      setStatus("retry");
      playTryAgain();
      speak(feedbackIncorrect);
    }
  };

  const is2x2 = config.gridType === "2x2";

  return (
    <div className="flex flex-col items-center">
      <div className="flex items-center gap-3 mb-2">
        <button
          type="button"
          onClick={() => speak(config.question)}
          className="tactile-btn bg-[#9B72CF] text-white p-3 cursor-pointer shrink-0"
          aria-label="Dengarkan instruksi"
        >
          <Volume2 className="w-6 h-6" />
        </button>
        <h2 className="text-2xl sm:text-3xl font-black text-[#2D3142] text-center">
          {config.question}
        </h2>
      </div>

      <p className="text-sm sm:text-base font-bold text-[#5C6378] mb-5">
        Ketuk potongan puzzle di bawah, lalu ketuk kotak yang cocok di papan!
      </p>

      {/* Puzzle Board */}
      <div
        className={`grid gap-2 p-3 rounded-3xl bg-white border-4 border-[#C8AEF0] shadow-md mb-6 ${
          is2x2 ? "grid-cols-2 w-[236px]" : "grid-cols-3 w-[280px]"
        }`}
      >
        {pieces.map((p) => {
          const isPlaced = placedSlots.includes(p.slotIndex);
          const slotW = is2x2 ? 100 : 80;
          const slotH = is2x2 ? 100 : 120;

          return (
            <button
              key={p.slotIndex}
              type="button"
              onClick={() => handlePlaceSlot(p.slotIndex)}
              className={`relative overflow-hidden rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-center ${
                isPlaced
                  ? "border-[#4ECDC4] bg-[#E8FAF0]"
                  : "border-dashed border-[#9B72CF] bg-[#F8F5FF] hover:bg-[#EFE7FF]"
              }`}
              style={{ width: slotW, height: slotH }}
            >
              {/* Faint guide shadow */}
              <div
                className={`absolute top-0 left-0 pointer-events-none ${
                  isPlaced ? "opacity-100" : "opacity-20 grayscale"
                }`}
                style={{
                  width: is2x2 ? 200 : 240,
                  height: is2x2 ? 200 : 120,
                  transform: is2x2
                    ? `translate(${p.slotIndex % 2 === 1 ? -100 : 0}px, ${
                        p.slotIndex >= 2 ? -100 : 0
                      }px)`
                    : `translate(${-p.slotIndex * 80}px, 0px)`,
                }}
              >
                <Illustration id={config.illustration} size={is2x2 ? 200 : 240} />
              </div>
              {!isPlaced && (
                <span className="relative z-10 text-xs font-black text-[#6B489E] bg-white/80 px-2 py-0.5 rounded-full">
                  {p.slotIndex + 1}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Pieces Tray */}
      <div className="flex flex-wrap items-center justify-center gap-4">
        {shuffledPieces.map((p) => {
          const isPlaced = placedSlots.includes(p.slotIndex);
          if (isPlaced) return null;
          const isSelected = selectedPieceSlot === p.slotIndex;
          const slotW = is2x2 ? 96 : 78;
          const slotH = is2x2 ? 96 : 114;

          return (
            <motion.button
              key={p.slotIndex}
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => handleSelectPiece(p.slotIndex)}
              className={`relative overflow-hidden rounded-2xl border-4 shadow-md cursor-pointer bg-white ${
                isSelected
                  ? "border-[#FF7B6B] ring-4 ring-[#FF7B6B]/30 scale-105"
                  : "border-[#DCE8F2]"
              }`}
              style={{ width: slotW, height: slotH }}
            >
              <div
                className="absolute top-0 left-0 pointer-events-none"
                style={{
                  width: is2x2 ? 192 : 234,
                  height: is2x2 ? 192 : 114,
                  transform: is2x2
                    ? `translate(${p.slotIndex % 2 === 1 ? -96 : 0}px, ${
                        p.slotIndex >= 2 ? -96 : 0
                      }px)`
                    : `translate(${-p.slotIndex * 78}px, 0px)`,
                }}
              >
                <Illustration id={config.illustration} size={is2x2 ? 192 : 234} />
              </div>
            </motion.button>
          );
        })}
      </div>

      <GameFeedbackBanner
        status={status}
        message={
          status === "correct"
            ? placedSlots.length >= pieces.length
              ? feedbackCorrect
              : "Tepat! Ayo pasang potongan berikutnya!"
            : feedbackIncorrect
        }
        hint={hintText || "Cocokkan gambar potongan dengan bayangan samar di papan!"}
      />
    </div>
  );
}
