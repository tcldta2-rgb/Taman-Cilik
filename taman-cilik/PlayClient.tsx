"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { getActivityById, getNextActivityInCategory } from "@/data";
import { GameEngine } from "@/components/games/GameEngine";

export default function PlayActivityPage() {
  const params = useParams<{ id: string }>();
  const activity = getActivityById(params.id);

  if (!activity) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center bg-[#FFFDF7]">
        <h1 className="text-2xl font-black mb-4">Permainan tidak ditemukan</h1>
        <Link href="/" className="tactile-btn bg-[#5AA9E6] text-white px-6 py-3 font-bold">
          Kembali ke Beranda
        </Link>
      </div>
    );
  }

  const next = getNextActivityInCategory(activity.id);

  return <GameEngine activity={activity} nextActivityId={next?.id} />;
}
