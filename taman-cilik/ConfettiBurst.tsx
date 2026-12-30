"use client";

import React from "react";
import { motion } from "framer-motion";

const COLORS = ["#FF7B6B", "#FFD166", "#4ECDC4", "#5AA9E6", "#9B72CF", "#FF85A1"];

export function ConfettiBurst({ active }: { active: boolean }) {
  if (!active) return null;

  const pieces = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    angle: (i / 18) * Math.PI * 2,
    distance: 70 + (i % 3) * 42,
    color: COLORS[i % COLORS.length],
    size: 10 + (i % 3) * 4,
  }));

  return (
    <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden">
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
          animate={{
            x: Math.cos(p.angle) * p.distance * 2,
            y: Math.sin(p.angle) * p.distance * 2 - 40,
            scale: [0, 1.3, 0.8],
            opacity: [1, 1, 0],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 1.0, ease: "easeOut" }}
          className="absolute rounded-full"
          style={{
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
          }}
        />
      ))}
    </div>
  );
}
