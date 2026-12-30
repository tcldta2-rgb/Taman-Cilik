"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Lock, ArrowLeft, ShieldCheck } from "lucide-react";

interface ParentalGateProps {
  onUnlock: () => void;
}

const CHALLENGES = [
  { question: "Berapa hasil dari 4 × 3 ?", answer: "12" },
  { question: "Berapa hasil dari 8 + 7 ?", answer: "15" },
  { question: "Berapa hasil dari 9 + 6 ?", answer: "15" },
  { question: "Berapa hasil dari 5 × 3 ?", answer: "15" },
  { question: "Berapa hasil dari 7 + 6 ?", answer: "13" },
];

export function ParentalGate({ onUnlock }: ParentalGateProps) {
  const [challengeIdx, setChallengeIdx] = useState(0);

  useEffect(() => {
    setChallengeIdx(Math.floor(Math.random() * CHALLENGES.length));
  }, []);

  const challenge = CHALLENGES[challengeIdx];

  const [input, setInput] = useState("");
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() === challenge.answer) {
      setError(false);
      onUnlock();
    } else {
      setError(true);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#EFF8FF] to-[#FFFDF7] flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-[2rem] bg-white border-4 border-[#DCE8F2] p-7 shadow-xl text-center">
        <div className="mx-auto w-16 h-16 rounded-full bg-[#F5EEFF] text-[#9B72CF] flex items-center justify-center mb-4">
          <Lock className="w-8 h-8" />
        </div>

        <h1
          className="text-2xl font-black text-[#2D3142]"
          style={{ fontFamily: "var(--font-fredoka)" }}
        >
          Area Khusus Orang Tua
        </h1>
        <p className="mt-2 text-sm font-bold text-[#5C6378]">
          Untuk menjaga keamanan si kecil, jawab pertanyaan singkat berikut untuk masuk ke dasbor orang tua:
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="rounded-2xl bg-[#FFF8EC] border-2 border-[#FFD166] py-3 px-4 text-xl font-black text-[#2D3142]">
            {challenge.question}
          </div>

          <input
            type="number"
            inputMode="numeric"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              setError(false);
            }}
            placeholder="Ketik jawaban angka..."
            className="w-full rounded-2xl border-3 border-[#DCE8F2] px-4 py-3 text-center text-xl font-black text-[#2D3142] focus:outline-none focus:border-[#9B72CF]"
            autoFocus
          />

          {error && (
            <p className="text-sm font-bold text-amber-700">
              Jawabannya belum tepat, silakan coba hitung lagi ya!
            </p>
          )}

          <button
            type="submit"
            className="tactile-btn w-full bg-[#9B72CF] text-white py-3.5 font-black text-lg flex items-center justify-center gap-2 cursor-pointer"
          >
            <ShieldCheck className="w-5 h-5" />
            <span>Buka Area Orang Tua</span>
          </button>
        </form>

        <div className="mt-5">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#5C6378] hover:text-[#2D3142]"
          >
            <ArrowLeft className="w-4 h-4" /> Kembali ke Dunia Bermain
          </Link>
        </div>
      </div>
    </div>
  );
}
