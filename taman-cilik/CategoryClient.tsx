"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { Home, Play, Star, Volume2, CheckCircle2 } from "lucide-react";
import { getCategoryById, LEVEL_INFO } from "@/data/categories";
import { getActivitiesByCategory } from "@/data/catalog";
import { CategoryId, LearningLevel } from "@/types/curriculum";
import { Illustration } from "@/components/illustrations/Illustration";
import { AudioControls } from "@/components/ui/AudioControls";
import { useAudio } from "@/context/AudioContext";
import { useProgress } from "@/context/ProgressContext";

const PAGE_SIZE = 24;

export default function CategoryPage() {
  const params = useParams<{ id: string }>();
  const category = getCategoryById(params.id);
  const { speak, playTap } = useAudio();
  const { progress, hydrated } = useProgress();
  const [levelFilter, setLevelFilter] = useState<LearningLevel | "all">("all");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  if (!category) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center bg-[#FFFDF7]">
        <h1 className="text-2xl font-black mb-4">Kategori tidak ditemukan</h1>
        <Link href="/" className="tactile-btn bg-[#5AA9E6] text-white px-6 py-3 font-bold">
          Kembali ke Beranda
        </Link>
      </div>
    );
  }

  const allInCat = getActivitiesByCategory(category.id as CategoryId);
  const filteredActivities =
    levelFilter === "all"
      ? allInCat
      : allInCat.filter((a) => a.level === levelFilter);
  const visibleActivities = filteredActivities.slice(0, visibleCount);
  const remainingCount = filteredActivities.length - visibleActivities.length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#EFF8FF] via-[#FFFDF7] to-[#F3FBF4] px-4 py-5 pb-12">
      {/* Header */}
      <header className="mx-auto max-w-5xl flex flex-wrap items-center justify-between gap-3 mb-6">
        <Link
          href="/"
          onClick={() => playTap()}
          className="tactile-btn bg-white border-2 border-[#DCE8F2] px-5 py-2.5 flex items-center gap-2 font-extrabold text-[#2D3142]"
        >
          <Home className="w-5 h-5 text-[#FF7B6B]" />
          <span>Beranda</span>
        </Link>

        <AudioControls />
      </header>

      <main className="mx-auto max-w-5xl">
        {/* Category Banner */}
        <section
          className={`rounded-[2rem] bg-gradient-to-br ${category.bgGradient} border-4 p-6 mb-6 shadow-md flex flex-col sm:flex-row items-center gap-5`}
          style={{ borderColor: category.borderColor }}
        >
          <div className="bg-white/80 rounded-3xl p-4 shadow-sm">
            <Illustration id={category.mascot} size={98} />
          </div>
          <div className="flex-1 text-center sm:text-left">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
              <span
                className="px-3.5 py-1 rounded-full text-sm font-black text-white"
                style={{ backgroundColor: category.badgeColor }}
              >
                Kategori {category.code}
              </span>
              <button
                type="button"
                onClick={() => speak(`${category.title}. ${category.description}`)}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-sm font-extrabold text-[#2D3142] cursor-pointer"
              >
                <Volume2 className="w-4 h-4 text-[#5AA9E6]" />
                <span>Dengarkan</span>
              </button>
            </div>
            <h1
              className="mt-2 text-3xl sm:text-4xl font-black text-[#2D3142]"
              style={{ fontFamily: "var(--font-fredoka)" }}
            >
              {category.title}
            </h1>
            <p className="mt-1 text-base sm:text-lg font-bold text-[#5C6378]">
              {category.description}
            </p>
          </div>
        </section>

        {/* Level Filter Pills (Free exploration across all levels!) */}
        <div className="flex flex-wrap items-center gap-2.5 mb-6">
          <button
            type="button"
            onClick={() => {
              playTap();
              setLevelFilter("all");
              setVisibleCount(PAGE_SIZE);
            }}
            className={`tactile-btn px-4 py-2 text-sm sm:text-base font-extrabold border-2 cursor-pointer ${
              levelFilter === "all"
                ? "bg-[#2D3142] border-[#2D3142] text-white"
                : "bg-white border-[#DCE8F2] text-[#2D3142]"
            }`}
          >
            Semua ({allInCat.length})
          </button>

          {([1, 2, 3] as LearningLevel[]).map((lvl) => {
            const info = LEVEL_INFO[lvl];
            const active = levelFilter === lvl;
            return (
              <button
                key={lvl}
                type="button"
                onClick={() => {
                  playTap();
                  setLevelFilter(lvl);
                  setVisibleCount(PAGE_SIZE);
                }}
                className="tactile-btn px-4 py-2 text-sm sm:text-base font-extrabold border-2 cursor-pointer"
                style={{
                  backgroundColor: active ? info.color : "#FFFFFF",
                  borderColor: active ? info.color : "#DCE8F2",
                  color: active ? "#FFFFFF" : "#2D3142",
                }}
              >
                {info.label}
              </button>
            );
          })}
        </div>

        {/* Activities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleActivities.map((act, idx) => {
            const isCompleted = hydrated && progress.completedIds.includes(act.id);
            const lvl = LEVEL_INFO[act.level];

            return (
              <motion.div
                key={act.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: (idx % PAGE_SIZE) * 0.03 }}
              >
                <Link
                  href={`/bermain/${act.id}`}
                  onClick={() => playTap()}
                  className={`tactile-card block bg-white p-5 h-full flex flex-col justify-between relative ${
                    isCompleted ? "border-[#4ECDC4]" : "border-[#DCE8F2]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="px-3 py-1 rounded-full text-xs font-extrabold"
                      style={{ backgroundColor: lvl.bg, color: lvl.color }}
                    >
                      {lvl.short}
                    </span>
                    {isCompleted ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#E8FAF0] px-2.5 py-1 text-xs font-extrabold text-[#1B4332]">
                        <CheckCircle2 className="w-4 h-4 text-[#2FB7AE]" />
                        Selesai
                      </span>
                    ) : (
                      <Star className="w-5 h-5 text-slate-300" />
                    )}
                  </div>

                  <div className="my-4 flex items-center justify-center">
                    <Illustration id={act.thumbnail} size={88} />
                  </div>

                  <div>
                    <h2 className="text-xl font-black text-[#2D3142] text-center">
                      {act.title}
                    </h2>
                    <p className="mt-1 text-sm font-bold text-[#5C6378] text-center line-clamp-2">
                      {act.instruction}
                    </p>
                    <div className="mt-4 flex justify-center">
                      <span
                        className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-black text-white shadow-sm"
                        style={{ backgroundColor: category.badgeColor }}
                      >
                        <Play className="w-4 h-4 fill-white" />
                        {isCompleted ? "Main Lagi" : "Ayo Main!"}
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {remainingCount > 0 && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => {
                playTap();
                setVisibleCount((count) => count + PAGE_SIZE);
              }}
              className="tactile-btn bg-white border-2 border-[#DCE8F2] px-8 py-3 text-base font-extrabold text-[#2D3142] cursor-pointer"
            >
              Muat lebih banyak ({remainingCount} lagi)
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
