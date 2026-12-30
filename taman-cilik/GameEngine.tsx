"use client";

import React, { useEffect, useState } from "react";
import { praiseFor } from "@/components/games/gameUtils";
import Link from "next/link";
import { motion } from "framer-motion";
import { Home, RotateCcw, ArrowRight, Star, Volume2 } from "lucide-react";
import { Activity } from "@/types/curriculum";
import { getCategoryById, LEVEL_INFO } from "@/data/categories";
import { KikiMascot } from "@/components/mascot/KikiMascot";
import { AudioControls } from "@/components/ui/AudioControls";
import { ConfettiBurst } from "@/components/ui/ConfettiBurst";
import { TapAnswerGame } from "@/components/games/TapAnswerGame";
import { CountObjectsGame } from "@/components/games/CountObjectsGame";
import { DragDropGame } from "@/components/games/DragDropGame";
import { PictureMatchGame } from "@/components/games/PictureMatchGame";
import { ShadowMatchGame } from "@/components/games/ShadowMatchGame";
import { OddOneOutGame } from "@/components/games/OddOneOutGame";
import { CompletePatternGame } from "@/components/games/CompletePatternGame";
import { ArrangeSequenceGame } from "@/components/games/ArrangeSequenceGame";
import { TraceShapeGame } from "@/components/games/TraceShapeGame";
import { ListenChooseGame } from "@/components/games/ListenChooseGame";
import { SimplePuzzleGame } from "@/components/games/SimplePuzzleGame";
import { SortingGame } from "@/components/games/SortingGame";
import { useAudio } from "@/context/AudioContext";
import { useProgress } from "@/context/ProgressContext";

interface GameEngineProps {
  activity: Activity;
  nextActivityId?: string;
}

export function GameEngine({ activity, nextActivityId }: GameEngineProps) {
  const { speak, playCelebrate, playTap } = useAudio();
  const { recordAttempt, markCompleted, setLastActivity } = useProgress();

  const [runKey, setRunKey] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const [praiseStep, setPraiseStep] = useState(0);
  const currentPraise = praiseFor(activity.feedbackCorrect, praiseStep);
  const [roundProgress, setRoundProgress] = useState<{ current: number; total: number }>(() => {
    if ("rounds" in activity) {
      return { current: 1, total: activity.rounds.length };
    }
    return { current: 1, total: 1 };
  });

  const category = getCategoryById(activity.category);
  const levelInfo = LEVEL_INFO[activity.level];

  useEffect(() => {
    setLastActivity(activity.id);
    const timer = setTimeout(() => {
      speak(activity.instruction);
    }, 300);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activity.id, runKey]);

  const handleAttempt = (isCorrect: boolean) => {
    recordAttempt(activity.id, activity.category, isCorrect);
    if (isCorrect) setPraiseStep((step) => step + 1);
  };

  const handleComplete = () => {
    markCompleted(activity.id, activity.category);
    setIsDone(true);
    playCelebrate();
    speak(`Hore! Kamu berhasil menyelesaikan ${activity.title}!`);
  };

  const handleReplay = () => {
    playTap();
    setIsDone(false);
    setRunKey((k) => k + 1);
    if ("rounds" in activity) {
      setRoundProgress({ current: 1, total: activity.rounds.length });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#EFF8FF] via-[#FFFDF7] to-[#F3FBF4] px-4 py-4 sm:py-6">
      <ConfettiBurst active={isDone} />

      {/* Top Child-Safe Navigation Bar */}
      <header className="mx-auto max-w-4xl flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-2.5">
          <Link
            href="/"
            onClick={() => playTap()}
            className="tactile-btn bg-white border-2 border-[#DCE8F2] px-4 py-2.5 flex items-center gap-2 font-extrabold text-[#2D3142]"
          >
            <Home className="w-5 h-5 text-[#FF7B6B]" />
            <span>Beranda</span>
          </Link>

          {category && (
            <Link
              href={`/kategori/${category.id}`}
              onClick={() => playTap()}
              className="tactile-btn bg-white border-2 border-[#DCE8F2] px-4 py-2.5 font-extrabold text-sm sm:text-base text-[#2D3142]"
            >
              {category.shortTitle}
            </Link>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleReplay}
            className="tactile-btn bg-white border-2 border-[#FFD166] px-3.5 py-2.5 flex items-center gap-1.5 font-extrabold text-sm sm:text-base text-[#2D3142] cursor-pointer"
            aria-label="Ulangi Permainan"
          >
            <RotateCcw className="w-5 h-5 text-[#F4A261]" />
            <span className="hidden sm:inline">Ulangi</span>
          </button>
          <AudioControls compact />
        </div>
      </header>

      {/* Main Game Card */}
      <main className="mx-auto max-w-4xl">
        {/* Title & Progress Indicator */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 px-2">
          <div className="flex items-center gap-2.5">
            <span
              className="px-3.5 py-1 rounded-full text-xs sm:text-sm font-extrabold"
              style={{ backgroundColor: levelInfo.bg, color: levelInfo.color }}
            >
              {levelInfo.short}
            </span>
            <h1 className="text-lg sm:text-xl font-black text-[#2D3142]">
              {activity.title}
            </h1>
          </div>

          <div className="flex items-center gap-1.5">
            {Array.from({ length: roundProgress.total }).map((_, idx) => {
              const filled = isDone || idx + 1 <= roundProgress.current;
              return (
                <Star
                  key={idx}
                  className={`w-6 h-6 transition-transform ${
                    filled
                      ? "text-[#FFB703] fill-[#FFD166] scale-110"
                      : "text-slate-300 fill-slate-100"
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* Instruction Pill */}
        {!isDone && (
          <div className="mb-5 flex items-center justify-center">
            <button
              type="button"
              onClick={() => speak(activity.instruction)}
              className="inline-flex items-center gap-2 rounded-full bg-white/90 border-2 border-[#DCE8F2] px-5 py-2 text-sm sm:text-base font-bold text-[#5C6378] shadow-sm hover:border-[#5AA9E6] cursor-pointer"
            >
              <Volume2 className="w-4 h-4 text-[#5AA9E6]" />
              <span>{activity.instruction}</span>
            </button>
          </div>
        )}

        {/* Active Game Stage or Completion Screen */}
        <div className="rounded-[2rem] bg-white/85 backdrop-blur border-4 border-[#E5EFF7] p-5 sm:p-8 shadow-lg">
          {isDone ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center text-center py-4"
            >
              <KikiMascot mood="cheer" size={160} />

              <div className="mt-2 flex items-center gap-2">
                <Star className="w-9 h-9 text-[#FFB703] fill-[#FFD166]" />
                <Star className="w-11 h-11 text-[#FFB703] fill-[#FFD166]" />
                <Star className="w-9 h-9 text-[#FFB703] fill-[#FFD166]" />
              </div>

              <h2 className="mt-3 text-3xl sm:text-4xl font-black text-[#2D3142]">
                Hore! Hebat Sekali!
              </h2>
              <p className="mt-2 text-lg sm:text-xl font-bold text-[#5C6378] max-w-md">
                {activity.feedbackCorrect} Kamu sudah menyelesaikan{" "}
                <span className="text-[#2D3142]">{activity.title}</span>!
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={handleReplay}
                  className="tactile-btn bg-[#FFD166] text-[#2D3142] px-6 py-3.5 font-black text-lg flex items-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-5 h-5" /> Main Lagi
                </button>

                {nextActivityId && (
                  <Link
                    href={`/bermain/${nextActivityId}`}
                    onClick={() => playTap()}
                    className="tactile-btn bg-[#4ECDC4] text-white px-7 py-3.5 font-black text-lg flex items-center gap-2"
                  >
                    <span>Lanjut Berikutnya</span>
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                )}

                {category && (
                  <Link
                    href={`/kategori/${category.id}`}
                    onClick={() => playTap()}
                    className="tactile-btn bg-[#EDF7FF] border-2 border-[#9FD3FA] text-[#2D3142] px-6 py-3.5 font-black text-lg"
                  >
                    Pilih Permainan Lain
                  </Link>
                )}
              </div>
            </motion.div>
          ) : (
            <div key={runKey}>
              {activity.gameType === "tap-answer" && (
                <TapAnswerGame
                  rounds={activity.rounds}
                  feedbackCorrect={currentPraise}
                  feedbackIncorrect={activity.feedbackIncorrect}
                  hintText={activity.hintText}
                  onAttempt={handleAttempt}
                  onComplete={handleComplete}
                  onRoundChange={(current, total) =>
                    setRoundProgress({ current, total })
                  }
                />
              )}

              {activity.gameType === "count-objects" && (
                <CountObjectsGame
                  rounds={activity.rounds}
                  feedbackCorrect={currentPraise}
                  feedbackIncorrect={activity.feedbackIncorrect}
                  hintText={activity.hintText}
                  onAttempt={handleAttempt}
                  onComplete={handleComplete}
                  onRoundChange={(current, total) =>
                    setRoundProgress({ current, total })
                  }
                />
              )}

              {activity.gameType === "drag-drop" && (
                <DragDropGame
                  config={activity.config}
                  feedbackCorrect={currentPraise}
                  feedbackIncorrect={activity.feedbackIncorrect}
                  hintText={activity.hintText}
                  onAttempt={handleAttempt}
                  onComplete={handleComplete}
                />
              )}

              {activity.gameType === "picture-match" && (
                <PictureMatchGame
                  config={activity.config}
                  feedbackCorrect={currentPraise}
                  feedbackIncorrect={activity.feedbackIncorrect}
                  hintText={activity.hintText}
                  onAttempt={handleAttempt}
                  onComplete={handleComplete}
                />
              )}

              {activity.gameType === "shadow-match" && (
                <ShadowMatchGame
                  rounds={activity.rounds}
                  feedbackCorrect={currentPraise}
                  feedbackIncorrect={activity.feedbackIncorrect}
                  hintText={activity.hintText}
                  onAttempt={handleAttempt}
                  onComplete={handleComplete}
                  onRoundChange={(current, total) =>
                    setRoundProgress({ current, total })
                  }
                />
              )}

              {activity.gameType === "odd-one-out" && (
                <OddOneOutGame
                  rounds={activity.rounds}
                  feedbackCorrect={currentPraise}
                  feedbackIncorrect={activity.feedbackIncorrect}
                  hintText={activity.hintText}
                  onAttempt={handleAttempt}
                  onComplete={handleComplete}
                  onRoundChange={(current, total) =>
                    setRoundProgress({ current, total })
                  }
                />
              )}

              {activity.gameType === "complete-pattern" && (
                <CompletePatternGame
                  rounds={activity.rounds}
                  feedbackCorrect={currentPraise}
                  feedbackIncorrect={activity.feedbackIncorrect}
                  hintText={activity.hintText}
                  onAttempt={handleAttempt}
                  onComplete={handleComplete}
                  onRoundChange={(current, total) =>
                    setRoundProgress({ current, total })
                  }
                />
              )}

              {activity.gameType === "arrange-sequence" && (
                <ArrangeSequenceGame
                  config={activity.config}
                  feedbackCorrect={currentPraise}
                  feedbackIncorrect={activity.feedbackIncorrect}
                  hintText={activity.hintText}
                  onAttempt={handleAttempt}
                  onComplete={handleComplete}
                />
              )}

              {activity.gameType === "trace-shape" && (
                <TraceShapeGame
                  config={activity.config}
                  feedbackCorrect={currentPraise}
                  feedbackIncorrect={activity.feedbackIncorrect}
                  hintText={activity.hintText}
                  onAttempt={handleAttempt}
                  onComplete={handleComplete}
                />
              )}

              {activity.gameType === "listen-choose" && (
                <ListenChooseGame
                  rounds={activity.rounds}
                  feedbackCorrect={currentPraise}
                  feedbackIncorrect={activity.feedbackIncorrect}
                  hintText={activity.hintText}
                  onAttempt={handleAttempt}
                  onComplete={handleComplete}
                  onRoundChange={(current, total) =>
                    setRoundProgress({ current, total })
                  }
                />
              )}

              {activity.gameType === "simple-puzzle" && (
                <SimplePuzzleGame
                  config={activity.config}
                  feedbackCorrect={currentPraise}
                  feedbackIncorrect={activity.feedbackIncorrect}
                  hintText={activity.hintText}
                  onAttempt={handleAttempt}
                  onComplete={handleComplete}
                />
              )}

              {activity.gameType === "sorting-game" && (
                <SortingGame
                  config={activity.config}
                  feedbackCorrect={currentPraise}
                  feedbackIncorrect={activity.feedbackIncorrect}
                  hintText={activity.hintText}
                  onAttempt={handleAttempt}
                  onComplete={handleComplete}
                />
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
