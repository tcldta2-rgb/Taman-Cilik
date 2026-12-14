"use client";

import React from "react";
import { Volume2, VolumeX, Music } from "lucide-react";
import { useAudio } from "@/context/AudioContext";

export function AudioControls({ compact = false }: { compact?: boolean }) {
  const { settings, toggleMute, setMusicEnabled, playTap } = useAudio();

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={() => {
          toggleMute();
        }}
        aria-label={settings.muted ? "Nyalakan Suara" : "Matikan Suara"}
        className={`tactile-btn flex items-center gap-2 px-3.5 py-2.5 border-2 font-bold text-sm sm:text-base cursor-pointer ${
          settings.muted
            ? "bg-slate-100 border-slate-300 text-slate-500"
            : "bg-white border-[#9FD3FA] text-[#2D3142]"
        }`}
      >
        {settings.muted ? (
          <VolumeX className="w-5 h-5 text-rose-500" />
        ) : (
          <Volume2 className="w-5 h-5 text-[#5AA9E6]" />
        )}
        {!compact && <span>{settings.muted ? "Suara Mati" : "Suara Aktif"}</span>}
      </button>

      {!compact && (
        <button
          type="button"
          onClick={() => {
            playTap();
            setMusicEnabled(!settings.musicEnabled);
          }}
          aria-label="Musik Latar"
          className={`tactile-btn flex items-center gap-1.5 px-3.5 py-2.5 border-2 font-bold text-sm sm:text-base cursor-pointer ${
            settings.musicEnabled && !settings.muted
              ? "bg-[#FFF3D6] border-[#FFD166] text-[#2D3142]"
              : "bg-white border-slate-200 text-slate-500"
          }`}
        >
          <Music className="w-5 h-5 text-[#F4A261]" />
          <span className="hidden sm:inline">
            {settings.musicEnabled ? "Musik Nyala" : "Musik"}
          </span>
        </button>
      )}
    </div>
  );
}
