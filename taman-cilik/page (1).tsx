"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Sparkles,
  Star,
  Volume2,
  ShieldCheck,
  X,
  Sun,
} from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { ALL_ACTIVITIES, getActivityById, getDailyActivities } from "@/data/catalog";
import { KikiMascot } from "@/components/mascot/KikiMascot";
import { Illustration } from "@/components/illustrations/Illustration";
import { AudioControls } from "@/components/ui/AudioControls";
import { useAudio } from "@/context/AudioContext";
import { useProgress } from "@/context/ProgressContext";

const WELCOME_MSG = "Halo, teman kecil! Ayo bermain dan belajar!";

export default function HomePage() {
  const { speak, playTap } = useAudio();
  const { progress, hydrated } = useProgress();
  const [showDailyModal, setShowDailyModal] = useState(false);

  const continueActivity =
    (progress.lastActivityId && getActivityById(progress.lastActivityId)) ||
    ALL_ACTIVITIES[0];

  const dailyActivities = getDailyActivities(progress.completedIds);
  const completedCount = progress.completedIds.length;
  const totalCount = ALL_ACTIVITIES.length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#DFF2FF] via-[#FFFDF7] to-[#EAF9EE] pb-12">
      {/* Decorative Sky Clouds & Sun */}
      <div className="pointer-events-none fixed inset-x-0 top-0 h-56 overflow-hidden z-0">
        <div className="absolute -top-6 left-6 opacity-80 animate-float-slow">
          <Illustration id="cloud" size={110} />
        </div>
        <div className="absolute top-3 right-8 opacity-85 animate-wiggle">
          <Illustration id="sun" size={90} />
        </div>
      </div>

      {/* Top Bar */}
      <header className="relative z-10 mx-auto max-w-6xl px-4 pt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 bg-white/90 border-2 border-[#BCE0FA] rounded-full px-4 py-2 shadow-sm">
          <Sparkles className="w-5 h-5 text-[#FFB703]" />
          <span
            className="text-lg sm:text-xl font-black text-[#2D3142]"
            style={{ fontFamily: "var(--font-fredoka)" }}
          >
            Taman Cilik
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <AudioControls />
          <Link
            href="/orang-tua"
            onClick={() => playTap()}
            className="tactile-btn bg-white border-2 border-[#DCE8F2] px-4 py-2.5 flex items-center gap-2 font-extrabold text-sm sm:text-base text-[#2D3142]"
          >
            <ShieldCheck className="w-5 h-5 text-[#9B72CF]" />
            <span>Area Orang Tua</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 mx-auto max-w-6xl px-4 mt-6">
        {/* Mascot Welcome Hero */}
        <section className="rounded-[2.25rem] bg-white/92 border-4 border-[#CFE8FA] p-5 sm:p-8 shadow-lg mb-7">
          <div className="flex flex-col lg:flex-row items-center gap-6">
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={() => speak(WELCOME_MSG)}
              className="shrink-0 cursor-pointer focus:outline-none"
              aria-label="Sapa Kiki"
            >
              <KikiMascot mood="wave" size={172} />
            </motion.button>

            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF4DC] border-2 border-[#FFD166] px-4 py-1.5 text-sm font-extrabold text-[#7A5600] mb-3">
                <Sun className="w-4 h-4 text-[#FFB703]" />
                <span>
                  {progress.childName
                    ? `Selamat datang kembali, ${progress.childName}!`
                    : "Dunia Bermain Kiki si Kelinci"}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row items-center lg:items-start gap-3">
                <h1
                  className="text-2xl sm:text-4xl font-black text-[#2D3142] leading-snug"
                  style={{ fontFamily: "var(--font-fredoka)" }}
                >
                  &ldquo;{WELCOME_MSG}&rdquo;
                </h1>
                <button
                  type="button"
                  onClick={() => speak(WELCOME_MSG)}
                  className="tactile-btn bg-[#5AA9E6] text-white p-3 shrink-0 cursor-pointer"
                  aria-label="Dengarkan sapaan Kiki"
                >
                  <Volume2 className="w-6 h-6" />
                </button>
              </div>

              {/* Action Buttons: Continue Learning & Daily Learning */}
              <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
                <Link
                  href={`/bermain/${continueActivity.id}`}
                  onClick={() => playTap()}
                  className="tactile-btn bg-[#FF7B6B] text-white px-7 py-4 font-black text-lg sm:text-xl flex items-center gap-2.5"
                >
                  <Play className="w-6 h-6 fill-white" />
                  <span>
                    {progress.lastActivityId ? "Lanjut Belajar" : "Mulai Bermain"}
                  </span>
                </Link>

                <button
                  type="button"
                  onClick={() => {
                    playTap();
                    setShowDailyModal(true);
                    speak("Ayo pilih permainan belajar hari ini!");
                  }}
                  className="tactile-btn bg-[#FFD166] text-[#2D3142] px-6 py-4 font-black text-lg sm:text-xl flex items-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-6 h-6 text-[#D97706]" />
                  <span>Belajar Hari Ini</span>
                </button>
              </div>
            </div>

            {/* Cheerful Star Progress Overview */}
            <div className="w-full lg:w-56 rounded-3xl bg-gradient-to-br from-[#FFF9E6] to-[#FFF0C7] border-3 border-[#FFD166] p-4 text-center shrink-0">
              <div className="flex items-center justify-center gap-1.5 text-[#D97706] font-extrabold text-sm">
                <Star className="w-5 h-5 fill-[#FFB703] text-[#FFB703]" />
                <span>Bintang Belajarku</span>
              </div>
              <div className="mt-1 text-4xl font-black text-[#2D3142]">
                {hydrated ? completedCount : 0}
                <span className="text-lg font-bold text-[#7A6A42]">
                  {" "}
                  / {totalCount}
                </span>
              </div>
              <div className="mt-2.5 h-3.5 w-full rounded-full bg-white/80 overflow-hidden border border-[#F5CA62]">
                <div
                  className="h-full rounded-full bg-[#4ECDC4] transition-all duration-500"
                  style={{
                    width: `${
                      hydrated
                        ? Math.max(4, Math.round((completedCount / totalCount) * 100))
                        : 4
                    }%`,
                  }}
                />
              </div>
              <p className="mt-2 text-xs font-bold text-[#6E5C2F]">
                Setiap langkah bermain selalu seru!
              </p>
            </div>
          </div>
        </section>

        {/* 8 Learning Categories Grid */}
        <section>
          <div className="flex items-center justify-between mb-4 px-1">
            <h2
              className="text-2xl sm:text-3xl font-black text-[#2D3142]"
              style={{ fontFamily: "var(--font-fredoka)" }}
            >
              Pilih Taman Belajarmu!
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CATEGORIES.map((cat, idx) => {
              const catActivities = ALL_ACTIVITIES.filter(
                (a) => a.category === cat.id
              );
              const catDone = hydrated
                ? catActivities.filter((a) =>
                    progress.completedIds.includes(a.id)
                  ).length
                : 0;

              return (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.04 }}
                >
                  <Link
                    href={`/kategori/${cat.id}`}
                    onClick={() => {
                      playTap();
                      speak(cat.title);
                    }}
                    className={`tactile-card block bg-gradient-to-br ${cat.bgGradient} p-5 h-full flex flex-col justify-between`}
                    style={{ borderColor: cat.borderColor }}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className="w-9 h-9 rounded-full text-white font-black text-lg flex items-center justify-center shadow-sm"
                        style={{ backgroundColor: cat.badgeColor }}
                      >
                        {cat.code}
                      </span>

                      <div className="flex items-center gap-1 rounded-full bg-white/85 px-2.5 py-1 text-xs font-extrabold text-[#2D3142]">
                        <Star className="w-4 h-4 fill-[#FFD166] text-[#FFB703]" />
                        <span>
                          {catDone}/{catActivities.length}
                        </span>
                      </div>
                    </div>

                    <div className="my-4 flex items-center justify-center">
                      <Illustration id={cat.mascot} size={96} />
                    </div>

                    <div className="text-center">
                      <h3
                        className="text-xl font-black text-[#2D3142]"
                        style={{ fontFamily: "var(--font-fredoka)" }}
                      >
                        {cat.title}
                      </h3>
                      <p className="mt-1 text-sm font-bold text-[#5C6378] leading-snug">
                        {cat.description}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Friendly Shared Play Note */}
        <footer className="mt-10 text-center">
          <div className="inline-block rounded-3xl bg-white/80 border-2 border-[#DCE8F2] px-6 py-3 text-sm font-bold text-[#5C6378]">
            Bermain bersama Ayah dan Ibu membuat belajar terasa lebih hangat. Jangan lupa istirahat dan bermain di luar juga ya!
          </div>
        </footer>
      </main>

      {/* Daily Learning Modal */}
      <AnimatePresence>
        {showDailyModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Belajar Hari Ini"
              initial={{ scale: 0.9, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 16 }}
              className="w-full max-w-2xl rounded-[2rem] bg-[#FFFDF7] border-4 border-[#FFD166] p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-7 h-7 text-[#FFB703]" />
                  <h2
                    className="text-2xl font-black text-[#2D3142]"
                    style={{ fontFamily: "var(--font-fredoka)" }}
                  >
                    Belajar Hari Ini
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setShowDailyModal(false)}
                  className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 cursor-pointer"
                  aria-label="Tutup"
                >
                  <X className="w-6 h-6 text-[#2D3142]" />
                </button>
              </div>

              <p className="text-base font-bold text-[#5C6378] mb-5">
                Kiki sudah menyiapkan 3 permainan seru untuk hari ini! Pilih mana yang mau kamu mainkan dulu:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {dailyActivities.map((act) => {
                  const cat = CATEGORIES.find((c) => c.id === act.category);
                  return (
                    <Link
                      key={act.id}
                      href={`/bermain/${act.id}`}
                      onClick={() => playTap()}
                      className="tactile-card bg-white border-[#DCE8F2] hover:border-[#4ECDC4] p-4 flex flex-col items-center text-center"
                    >
                      <Illustration id={act.thumbnail} size={74} />
                      <span
                        className="mt-2 px-2.5 py-0.5 rounded-full text-xs font-extrabold text-white"
                        style={{ backgroundColor: cat?.badgeColor || "#5AA9E6" }}
                      >
                        {cat?.shortTitle}
                      </span>
                      <span className="mt-2 text-base font-black text-[#2D3142]">
                        {act.title}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
