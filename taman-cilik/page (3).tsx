"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Home,
  Star,
  CheckCircle2,
  Sparkles,
  Volume2,
  Trash2,
  Heart,
  Clock,
  TrendingUp,
  User,
} from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { ALL_ACTIVITIES, getActivityById } from "@/data/catalog";
import { PARENT_GUIDE } from "@/data/parent-guide";
import { ParentalGate } from "@/components/parent/ParentalGate";
import { useAudio } from "@/context/AudioContext";
import { useProgress } from "@/context/ProgressContext";

export default function ParentDashboardPage() {
  const [unlocked, setUnlocked] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const {
    settings,
    setMuted,
    setVoiceEnabled,
    setSfxEnabled,
    setMusicEnabled,
    setVolume,
  } = useAudio();
  const { progress, setChildName, resetProgress } = useProgress();
  const [nameInput, setNameInput] = useState(progress.childName);
  const [nameSaved, setNameSaved] = useState(false);

  if (!unlocked) {
    return (
      <ParentalGate
        onUnlock={() => {
          setNameInput(progress.childName);
          setUnlocked(true);
        }}
      />
    );
  }

  const totalActivities = ALL_ACTIVITIES.length;
  const totalCompleted = progress.completedIds.length;

  const statsValues = Object.values(progress.activityStats);
  const totalCorrect = statsValues.reduce((sum, s) => sum + s.correctCount, 0);
  const totalRetries = statsValues.reduce((sum, s) => sum + s.retryCount, 0);

  // Frequently practiced categories (sorted by total attempts desc)
  const categoryUsage = CATEGORIES.map((cat) => {
    const activitiesInCat = ALL_ACTIVITIES.filter((a) => a.category === cat.id);
    const completedInCat = activitiesInCat.filter((a) =>
      progress.completedIds.includes(a.id)
    ).length;
    const attemptsInCat = activitiesInCat.reduce(
      (sum, a) => sum + (progress.activityStats[a.id]?.attempts ?? 0),
      0
    );
    const retriesInCat = activitiesInCat.reduce(
      (sum, a) => sum + (progress.activityStats[a.id]?.retryCount ?? 0),
      0
    );

    return {
      category: cat,
      total: activitiesInCat.length,
      completed: completedInCat,
      attempts: attemptsInCat,
      retries: retriesInCat,
    };
  });

  const mostPracticed = [...categoryUsage]
    .filter((c) => c.attempts > 0)
    .sort((a, b) => b.attempts - a.attempts)
    .slice(0, 3);

  const suggestedForMorePlay = [...categoryUsage]
    .filter((c) => c.completed < c.total)
    .sort((a, b) => b.retries - a.retries || a.completed - b.completed)
    .slice(0, 3);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    setChildName(nameInput);
    setNameSaved(true);
    setTimeout(() => setNameSaved(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#F7FAFC] text-[#2D3142] pb-14">
      {/* Header */}
      <header className="bg-white border-b-2 border-[#E2EEF8] px-4 py-4">
        <div className="mx-auto max-w-5xl flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1
              className="text-2xl sm:text-3xl font-black text-[#2D3142]"
              style={{ fontFamily: "var(--font-fredoka)" }}
            >
              Dasbor Orang Tua — Taman Cilik
            </h1>
            <p className="text-sm font-bold text-[#5C6378]">
              Pantau perjalanan bermain & belajar si kecil secara positif dan hangat.
            </p>
          </div>

          <Link
            href="/"
            className="tactile-btn bg-[#4ECDC4] text-white px-5 py-2.5 font-extrabold flex items-center gap-2"
          >
            <Home className="w-5 h-5" />
            <span>Kembali ke Mode Anak</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 mt-6 space-y-6">
        {/* Supportive Co-Learning Banner */}
        <section className="rounded-3xl bg-gradient-to-r from-[#FFF8EC] to-[#FFF0F6] border-2 border-[#FFD166] p-5 flex items-start gap-3.5">
          <Heart className="w-7 h-7 text-[#FF7B6B] shrink-0 mt-0.5" />
          <div>
            <h2 className="text-lg font-black text-[#2D3142]">
              Pendampingan Belajar Anak Usia 3 Tahun
            </h2>
            <p className="text-sm font-semibold text-[#5C6378] mt-1 leading-relaxed">
              Setiap anak berkembang dengan kecepatannya sendiri. Aplikasi ini dirancang untuk
              bermain bersama orang tua selama 10–15 menit per sesi, lalu dilanjutkan dengan
              aktivitas nyata seperti membaca buku cerita, menggambar, dan bermain fisik.
            </p>
          </div>
        </section>

        {/* Summary Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-3xl bg-white border-2 border-[#E2EEF8] p-5 shadow-xs">
            <div className="flex items-center gap-2 text-sm font-extrabold text-[#5C6378]">
              <Star className="w-5 h-5 text-[#FFB703] fill-[#FFD166]" />
              <span>Aktivitas Selesai</span>
            </div>
            <p className="mt-2 text-3xl font-black text-[#2D3142]">
              {totalCompleted} <span className="text-lg font-bold text-[#5C6378]">/ {totalActivities}</span>
            </p>
            <p className="mt-1 text-xs font-bold text-[#2FB7AE]">
              Semua aktivitas dapat dimainkan ulang kapan saja
            </p>
          </div>

          <div className="rounded-3xl bg-white border-2 border-[#E2EEF8] p-5 shadow-xs">
            <div className="flex items-center gap-2 text-sm font-extrabold text-[#5C6378]">
              <CheckCircle2 className="w-5 h-5 text-[#3BB273]" />
              <span>Jawaban Tepat</span>
            </div>
            <p className="mt-2 text-3xl font-black text-[#3BB273]">{totalCorrect}</p>
            <p className="mt-1 text-xs font-bold text-[#5C6378]">
              Momen keberhasilan yang sudah dirayakan bersama
            </p>
          </div>

          <div className="rounded-3xl bg-white border-2 border-[#E2EEF8] p-5 shadow-xs">
            <div className="flex items-center gap-2 text-sm font-extrabold text-[#5C6378]">
              <Sparkles className="w-5 h-5 text-[#9B72CF]" />
              <span>Kesempatan Mencoba Lagi</span>
            </div>
            <p className="mt-2 text-3xl font-black text-[#9B72CF]">{totalRetries}</p>
            <p className="mt-1 text-xs font-bold text-[#5C6378]">
              Bagian alami dari proses eksplorasi & belajar
            </p>
          </div>
        </section>

        {/* Category Progress */}
        <section className="rounded-3xl bg-white border-2 border-[#E2EEF8] p-6 shadow-xs">
          <h2 className="text-xl font-black text-[#2D3142] mb-4">
            Progres per Kategori Belajar
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {categoryUsage.map(({ category, total, completed, attempts }) => {
              const pct = Math.round((completed / total) * 100);
              return (
                <div
                  key={category.id}
                  className="rounded-2xl border border-[#E5EFF7] p-4 bg-[#FAFCFF]"
                >
                  <div className="flex items-center justify-between text-sm font-extrabold mb-2">
                    <span className="text-[#2D3142]">
                      {category.code}. {category.title}
                    </span>
                    <span className="text-[#5C6378]">
                      {completed}/{total} ({attempts} kali coba)
                    </span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: category.badgeColor,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Tujuan belajar & kegiatan bersama di luar layar */}
        <section className="rounded-3xl bg-white border-2 border-[#E2EEF8] p-6 shadow-xs">
          <h2 className="text-xl font-black text-[#2D3142] mb-1">
            Tujuan Belajar &amp; Kegiatan Bersama di Rumah
          </h2>
          <p className="text-xs font-semibold text-[#5C6378] mb-4">
            Ide bermain sederhana untuk dilakukan bersama anak. Catatan progres di aplikasi ini
            hanya gambaran aktivitas bermain, bukan penilaian perkembangan klinis.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CATEGORIES.map((category) => {
              const guide = PARENT_GUIDE[category.id];
              return (
                <div
                  key={category.id}
                  className="rounded-2xl border border-[#E5EFF7] p-4 bg-[#FAFCFF]"
                >
                  <h3
                    className="text-sm font-black mb-1"
                    style={{ color: category.badgeColor }}
                  >
                    {category.code}. {category.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#5C6378] mb-2">
                    {guide.objective}
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-xs font-bold text-[#2D3142]">
                    {guide.offlineActivities.map((tip) => (
                      <li key={tip}>{tip}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* Insights: Frequent & Suggested */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-3xl bg-white border-2 border-[#E2EEF8] p-6 shadow-xs">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-5 h-5 text-[#4ECDC4]" />
              <h2 className="text-lg font-black text-[#2D3142]">
                Topik yang Sering Dimainkan
              </h2>
            </div>
            {mostPracticed.length === 0 ? (
              <p className="text-sm font-semibold text-[#5C6378]">
                Belum ada aktivitas yang dimainkan. Yuk mulai bermain bersama Kiki!
              </p>
            ) : (
              <ul className="space-y-2.5">
                {mostPracticed.map((item) => (
                  <li
                    key={item.category.id}
                    className="flex items-center justify-between rounded-2xl bg-[#F4FBF9] px-4 py-2.5 text-sm font-bold"
                  >
                    <span>{item.category.title}</span>
                    <span className="text-[#2FB7AE]">{item.attempts} interaksi</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-3xl bg-white border-2 border-[#E2EEF8] p-6 shadow-xs">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-5 h-5 text-[#FFB703]" />
              <h2 className="text-lg font-black text-[#2D3142]">
                Topik yang Seru untuk Diajak Bermain Lagi
              </h2>
            </div>
            <ul className="space-y-2.5">
              {suggestedForMorePlay.map((item) => (
                <li
                  key={item.category.id}
                  className="flex items-center justify-between rounded-2xl bg-[#FFF9EB] px-4 py-2.5 text-sm font-bold"
                >
                  <span>{item.category.title}</span>
                  <Link
                    href={`/kategori/${item.category.id}`}
                    className="text-[#D97706] underline"
                  >
                    Buka Topik
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Recent Activities */}
        <section className="rounded-3xl bg-white border-2 border-[#E2EEF8] p-6 shadow-xs">
          <div className="flex items-center gap-2 mb-3">
            <Clock className="w-5 h-5 text-[#5AA9E6]" />
            <h2 className="text-xl font-black text-[#2D3142]">
              Aktivitas Belajar Terbaru
            </h2>
          </div>
          {progress.recentActivities.length === 0 ? (
            <p className="text-sm font-semibold text-[#5C6378]">
              Belum ada riwayat aktivitas hari ini.
            </p>
          ) : (
            <div className="space-y-2">
              {progress.recentActivities.slice(0, 8).map((entry) => {
                const act = getActivityById(entry.activityId);
                if (!act) return null;
                return (
                  <div
                    key={`${entry.activityId}-${entry.timestamp}`}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#FAFCFF] border border-[#E5EFF7] px-4 py-2.5 text-sm"
                  >
                    <div className="font-extrabold text-[#2D3142]">{act.title}</div>
                    <div className="flex items-center gap-3">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-extrabold ${
                          entry.completed
                            ? "bg-[#E8FAF0] text-[#1B4332]"
                            : "bg-[#FFF8E1] text-[#6B4E00]"
                        }`}
                      >
                        {entry.completed ? "Selesai" : "Sedang Eksplorasi"}
                      </span>
                      <span className="text-xs font-semibold text-[#5C6378]">
                        {new Date(entry.timestamp).toLocaleDateString("id-ID", {
                          day: "numeric",
                          month: "short",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Settings: Child Name & Audio */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Optional Name */}
          <div className="rounded-3xl bg-white border-2 border-[#E2EEF8] p-6 shadow-xs">
            <div className="flex items-center gap-2 mb-2">
              <User className="w-5 h-5 text-[#5AA9E6]" />
              <h2 className="text-lg font-black text-[#2D3142]">
                Personalisasi Nama Panggilan (Opsional)
              </h2>
            </div>
            <p className="text-xs font-semibold text-[#5C6378] mb-3">
              Disimpan hanya di perangkat ini untuk permainan &ldquo;Kenali Namamu Sendiri&rdquo;. Tidak dikirim ke server mana pun.
            </p>
            <form onSubmit={handleSaveName} className="flex gap-2">
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Contoh: Aira"
                maxLength={24}
                className="flex-1 rounded-2xl border-2 border-[#DCE8F2] px-4 py-2 font-bold text-[#2D3142] focus:outline-none focus:border-[#5AA9E6]"
              />
              <button
                type="submit"
                className="tactile-btn bg-[#5AA9E6] text-white px-5 py-2 font-extrabold cursor-pointer"
              >
                Simpan
              </button>
            </form>
            {nameSaved && (
              <p className="mt-2 text-xs font-extrabold text-[#2FB7AE]">
                Nama tersimpan secara lokal!
              </p>
            )}
          </div>

          {/* Audio Settings */}
          <div className="rounded-3xl bg-white border-2 border-[#E2EEF8] p-6 shadow-xs">
            <div className="flex items-center gap-2 mb-3">
              <Volume2 className="w-5 h-5 text-[#FF7B6B]" />
              <h2 className="text-lg font-black text-[#2D3142]">Pengaturan Audio</h2>
            </div>

            <div className="space-y-3 text-sm font-bold">
              <label className="flex items-center justify-between cursor-pointer">
                <span>Matikan Semua Suara (Mute)</span>
                <input
                  type="checkbox"
                  checked={settings.muted}
                  onChange={(e) => setMuted(e.target.checked)}
                  className="w-5 h-5 accent-[#FF7B6B]"
                />
              </label>

              <label className="flex items-center justify-between cursor-pointer">
                <span>Suara Instruksi Bahasa Indonesia</span>
                <input
                  type="checkbox"
                  checked={settings.voiceEnabled}
                  onChange={(e) => setVoiceEnabled(e.target.checked)}
                  className="w-5 h-5 accent-[#4ECDC4]"
                />
              </label>

              <label className="flex items-center justify-between cursor-pointer">
                <span>Efek Suara Permainan</span>
                <input
                  type="checkbox"
                  checked={settings.sfxEnabled}
                  onChange={(e) => setSfxEnabled(e.target.checked)}
                  className="w-5 h-5 accent-[#4ECDC4]"
                />
              </label>

              <label className="flex items-center justify-between cursor-pointer">
                <span>Musik Latar Lembut</span>
                <input
                  type="checkbox"
                  checked={settings.musicEnabled}
                  onChange={(e) => setMusicEnabled(e.target.checked)}
                  className="w-5 h-5 accent-[#FFD166]"
                />
              </label>

              <div className="pt-1">
                <div className="flex justify-between text-xs text-[#5C6378] mb-1">
                  <span>Volume</span>
                  <span>{Math.round(settings.volume * 100)}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={settings.volume}
                  onChange={(e) => setVolume(Number(e.target.value))}
                  className="w-full accent-[#5AA9E6]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Reset Progress */}
        <section className="rounded-3xl bg-white border-2 border-rose-100 p-6 shadow-xs">
          <h2 className="text-lg font-black text-[#2D3142] mb-1">
            Atur Ulang Progres Belajar
          </h2>
          <p className="text-sm font-semibold text-[#5C6378] mb-4">
            Menghapus seluruh catatan bintang dan riwayat aktivitas di perangkat ini.
          </p>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-2 rounded-full bg-rose-50 border-2 border-rose-200 px-5 py-2.5 text-sm font-extrabold text-rose-700 hover:bg-rose-100 cursor-pointer"
            >
              <Trash2 className="w-4 h-4" /> Hapus Progres Belajar
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-sm font-extrabold text-rose-700">
                Yakin ingin mengatur ulang semua progres?
              </span>
              <button
                type="button"
                onClick={() => {
                  resetProgress();
                  setConfirmReset(false);
                }}
                className="rounded-full bg-rose-600 text-white px-5 py-2 text-sm font-extrabold cursor-pointer"
              >
                Ya, Atur Ulang
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-full bg-slate-100 text-[#2D3142] px-5 py-2 text-sm font-extrabold cursor-pointer"
              >
                Batal
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
