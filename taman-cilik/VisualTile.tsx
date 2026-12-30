"use client";

import React from "react";
import { Illustration } from "@/components/illustrations/Illustration";
import { VisualOption } from "@/types/curriculum";

interface VisualTileProps {
  item: VisualOption;
  size?: number;
  silhouette?: boolean;
  hideLabel?: boolean;
}

export function VisualTile({
  item,
  size = 76,
  silhouette = false,
  hideLabel = false,
}: VisualTileProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-1.5 text-center">
      {item.illustration ? (
        <Illustration
          id={item.illustration}
          size={size}
          color={item.color}
          scale={item.scale ?? 1}
          silhouette={silhouette}
        />
      ) : item.letter ? (
        <div
          className="flex items-center justify-center rounded-2xl font-black tracking-wide shadow-inner"
          style={{
            width: size,
            height: size,
            backgroundColor: item.color ? `${item.color}22` : "#EFF8FF",
            color: item.color || "#2D3142",
            fontSize: Math.round(size * 0.62),
          }}
        >
          {item.letter}
        </div>
      ) : item.number !== undefined ? (
        <div
          className="flex items-center justify-center rounded-2xl font-black shadow-inner"
          style={{
            width: size,
            height: size,
            backgroundColor: item.color ? `${item.color}22` : "#FFF3D6",
            color: item.color || "#2D3142",
            fontSize: Math.round(size * 0.58),
          }}
        >
          {item.number}
        </div>
      ) : item.color ? (
        <div
          className="rounded-full border-4 border-white shadow-md"
          style={{
            width: Math.round(size * 0.78),
            height: Math.round(size * 0.78),
            backgroundColor: item.color,
          }}
        />
      ) : null}

      {!hideLabel && item.label ? (
        <span className="text-base sm:text-lg font-extrabold text-[#2D3142] leading-tight">
          {item.label}
        </span>
      ) : null}
    </div>
  );
}
