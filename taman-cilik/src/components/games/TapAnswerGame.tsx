"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Volume2 } from "lucide-react";
import { TapRound, VisualOption } from "@/types/curriculum";
import { Illustration } from "@/components/illustrations/Illustration";
import { VisualTile } from "@/components/ui/VisualTile";
import { GameFeedbackBanner } from "@/components/games/GameFeedbackBanner";
import { useAudio } from "@/context/AudioContext";
import { useProgress } from "@/context/ProgressContext";

interface TapAnswerGameProps {
  rounds: TapRound[];
  feedbackCorrect: string;
  feedbackIncorrect: string;
  hintText?: string;
  onAttempt: (isCorrect: boolean) => void;
  onComplete: () => void;
  onRoundChange?: (current: number, total: number) => void;
}

export function TapAnswerGame({
  rounds,
  feedbackCorrect,
  feedbackIncorrect,
  hintText,
  onAttempt,
  onComplete,
  onRoundChange,
}: TapAnswerGameProps) {
  const { speak, playSuccess, playTryAgain, playTap } = useAudio();
  const { progress } = useProgress();
  const [roundIdx, setRoundIdx] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "correct" | "retry">("idle");
  const [locked, setLocked] = useState(false);

  const current = rounds[roundIdx];
  const childName = progress.childName.trim();

  // Dynamic support for "Kenali Namamu" when parent has entered child's name
  const isChildNameRound = Boolean(current.usesChildName && childName.length > 0);
  const resolvedQuestion = isChildNameRound
    ? `Halo ${childName}! Yang mana tulisan namamu, ${childName}?`
    : current.question;

  const resolvedOptions: VisualOption[] = isChildNameRound
    ? [
        { id: "child-name-correct", label: childName, color: "#4ECDC4" },
        { id: "name-alt-1", label: childName === "Budi" ? "Sari" : "Budi", color: "#FFD166" },
        { id: "name-alt-2", label: childName === "Kiki" ? "Miko" : "Kiki", color: "#FF85A1" },
      ]
    : current.options;

  const resolvedCorrectId = isChildNameRound ? "child-name-correct" : current.correctId;

  const handleSelect = (option: VisualOption) => {
    if (locked) return;
    playTap();
    setSelectedId(option.id);
    const isCorrect = option.id === resolvedCorrectId;
    onAttempt(isCorrect);

    if (isCorrect) {
      setStatus("correct");
      setLocked(true);
      playSuccess();
      const praise = isChildNameRound
        ? `Hebat! Itu benar namamu, ${childName}!`
        : feedbackCorrect;
      speak(praise);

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
      {/* Question Prompt */}
      <div className="flex items-center gap-3 mb-5">
        <button
          type="button"
          onClick={() => speak(resolvedQuestion)}
          className="tactile-btn bg-[#5AA9E6] text-white p-3 cursor-pointer shrink-0"
          aria-label="Dengarkan pertanyaan"
        >
          <Volume2 className="w-6 h-6" />
        </button>
        <h2 className="text-2xl sm:text-3xl font-black text-[#2D3142] text-center">
          {resolvedQuestion}
        </h2>
      </div>

      {/* Central Visual */}
      {current.visual && (
        <div className="mb-6 w-full max-w-2xl rounded-3xl bg-white/90 border-3 border-[#E2EEF8] p-5 sm:p-6 shadow-sm flex flex-col items-center justify-center">
          {current.visual.kind === "illustration" && (
            <>
              <Illustration
                id={current.visual.illustration}
                size={132}
                color={current.visual.color}
                scale={current.visual.scale ?? 1}
              />
              {current.visual.caption && (
                <p className="mt-2 text-lg font-bold text-[#5C6378]">
                  {current.visual.caption}
                </p>
              )}
            </>
          )}

          {current.visual.kind === "group" && (() => {
            const groupVisual = current.visual;
            return (
              <div className="flex flex-wrap items-center justify-center gap-3">
                {Array.from({ length: groupVisual.count }).map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: i * 0.06 }}
                  >
                    <Illustration
                      id={groupVisual.illustration}
                      size={78}
                      color={groupVisual.color}
                    />
                  </motion.div>
                ))}
              </div>
            );
          })()}

          {current.visual.kind === "comparison" && (
            <div className="grid grid-cols-2 gap-4 w-full">
              <div className="rounded-2xl bg-[#FFF6EC] border-2 border-[#FFD6A5] p-3 flex flex-col items-center">
                <span className="text-base font-extrabold mb-2 text-[#2D3142]">
                  {current.visual.leftLabel}
                </span>
                <div className="flex flex-wrap justify-center gap-1.5">
                  {Array.from({ length: current.visual.leftCount }).map((_, idx) => (
                    <Illustration
                      key={idx}
                      id={current.visual!.kind === "comparison" ? current.visual!.leftIllustration : "apple"}
                      size={52}
                    />
                  ))}
                </div>
              </div>
              <div className="rounded-2xl bg-[#EDF7FF] border-2 border-[#9FD3FA] p-3 flex flex-col items-center">
                <span className="text-base font-extrabold mb-2 text-[#2D3142]">
                  {current.visual.rightLabel}
                </span>
                <div className="flex flex-wrap justify-center gap-1.5">
                  {Array.from({ length: current.visual.rightCount }).map((_, idx) => (
                    <Illustration
                      key={idx}
                      id={current.visual!.kind === "comparison" ? current.visual!.rightIllustration : "apple"}
                      size={52}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {current.visual.kind === "letter" && (
            <button
              type="button"
              onClick={() =>
                speak(`Huruf ${current.visual?.kind === "letter" ? current.visual.letter : ""}`)
              }
              className="w-32 h-32 rounded-3xl bg-[#EDF7FF] border-4 border-[#9FD3FA] flex items-center justify-center text-7xl font-black text-[#2D3142] cursor-pointer hover:scale-105 transition-transform"
              style={{ color: current.visual.color || "#2D3142" }}
            >
              {current.visual.letter}
            </button>
          )}

          {current.visual.kind === "number" && (
            <button
              type="button"
              onClick={() =>
                speak(`Angka ${current.visual?.kind === "number" ? current.visual.number : ""}`)
              }
              className="w-32 h-32 rounded-3xl bg-[#FFF4DC] border-4 border-[#FFD166] flex items-center justify-center text-7xl font-black text-[#2D3142] cursor-pointer hover:scale-105 transition-transform"
              style={{ color: current.visual.color || "#FF7B6B" }}
            >
              {current.visual.number}
            </button>
          )}

          {current.visual.kind === "story" && (
            <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
              <Illustration id={current.visual.illustration} size={110} />
              <div className="space-y-2">
                <p className="text-lg sm:text-xl font-bold text-[#2D3142] leading-relaxed">
                  {current.visual.storyText}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    speak(current.visual?.kind === "story" ? current.visual.storyText : "")
                  }
                  className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#5AA9E6] cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" /> Dengarkan Cerita
                </button>
              </div>
            </div>
          )}

          {current.visual.kind === "child-name" && (
            <div className="text-center">
              {childName ? (
                <div className="rounded-2xl bg-[#E8FBF9] border-2 border-[#4ECDC4] px-6 py-4">
                  <p className="text-sm font-bold text-[#2FA69E] uppercase tracking-wider">
                    Kartu Nama Istimewa
                  </p>
                  <p className="text-4xl font-black text-[#2D3142] mt-1">{childName}</p>
                </div>
              ) : (
                <div className="rounded-2xl bg-[#FFF8E1] border-2 border-[#FFD166] px-5 py-3">
                  <p className="text-base font-bold text-[#6B4E00]">
                    Orang tua bisa memasukkan nama anak di Area Orang Tua agar kartu nama muncul!
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Options Grid */}
      <div
        className={`grid gap-4 w-full max-w-2xl ${
          resolvedOptions.length <= 2
            ? "grid-cols-2"
            : resolvedOptions.length === 3
            ? "grid-cols-3"
            : "grid-cols-2 sm:grid-cols-4"
        }`}
      >
        {resolvedOptions.map((opt) => {
          const isSelected = selectedId === opt.id;
          const isCorrectChoice = status === "correct" && isSelected;
          const isRetryChoice = status === "retry" && isSelected;

          return (
            <motion.button
              key={opt.id}
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={() => handleSelect(opt)}
              className={`tactile-card min-h-[120px] p-4 flex flex-col items-center justify-center cursor-pointer ${
                isCorrectChoice
                  ? "bg-[#E8FAF0] border-[#4ECDC4]"
                  : isRetryChoice
                  ? "bg-[#FFF8E1] border-[#FFD166]"
                  : "bg-white border-[#DCE8F2] hover:border-[#5AA9E6]"
              }`}
            >
              {isChildNameRound ? (
                <span className="text-2xl sm:text-3xl font-black text-[#2D3142]">
                  {opt.label}
                </span>
              ) : (
                <VisualTile item={opt} size={78} />
              )}
            </motion.button>
          );
        })}
      </div>

      <GameFeedbackBanner
        status={status}
        message={
          status === "correct"
            ? isChildNameRound
              ? `Hebat! Itu namamu, ${childName}!`
              : feedbackCorrect
            : feedbackIncorrect
        }
        hint={hintText}
      />
    </div>
  );
}
